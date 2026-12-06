"""
Core tracer module.
Contains the @tracer.watch() decorator and AegisTracer class.
"""

import time
import hashlib
import asyncio
import functools
import contextvars
import uuid
from datetime import datetime
from functools import wraps
from typing import Optional, Any

from .schema import TraceLog, ActionLog
from .transport import TraceTransport

# Global context for the active trace in the current execution flow
_active_trace: contextvars.ContextVar[Optional[TraceLog]] = contextvars.ContextVar(
    "_active_trace", default=None
)


class AgentKilledException(Exception):
    """
    Raised when AegisTrace kills an agent due to high anomaly score.
    The user's code can catch this if needed.
    """

    def __init__(self, agent_id: str, reason: str, anomaly_score: float):
        self.agent_id = agent_id
        self.reason = reason
        self.anomaly_score = anomaly_score
        super().__init__(
            f"Agent '{agent_id}' killed by AegisTrace. "
            f"Anomaly score: {anomaly_score}. Reason: {reason}"
        )


class AegisTracer:
    """
    Main AegisTrace tracer class.

    Usage:
        from aegistrace import tracer

        @tracer.watch(agent_id="my_agent")
        def my_agent_function(task: str):
            # your agent code here
            return result
    """

    def __init__(
        self,
        engine_url: str = "http://localhost:8000",
        kill_threshold: float = 0.8,
        enabled: bool = True,
    ):
        self.engine_url = engine_url
        self.kill_threshold = kill_threshold
        self.enabled = enabled
        self._session_id = f"sess_{uuid.uuid4().hex[:6]}"
        self._transport = TraceTransport(engine_url)

    @property
    def active_trace(self) -> Optional[TraceLog]:
        """Returns the currently active trace in this context, if any."""
        return _active_trace.get()

    def get_active_trace(self) -> TraceLog:
        """
        Returns the active trace.
        If no trace is active, returns a placeholder to prevent crashes.
        """
        trace = _active_trace.get()
        if trace is None:
            return TraceLog(agent_id="unwrapped_agent")
        return trace

    def configure(
        self,
        engine_url: str | None = None,
        kill_threshold: float | None = None,
        enabled: bool | None = None,
    ):
        """Reconfigure the global tracer at runtime."""
        if engine_url is not None:
            self.engine_url = engine_url
            self._transport = TraceTransport(engine_url)
        if kill_threshold is not None:
            self.kill_threshold = kill_threshold
        if enabled is not None:
            self.enabled = enabled

    # ── Sync decorator ────────────────────────────────────────────

    def watch(
        self,
        agent_id: str,
        compliance_level: str = "standard",
        capture_state: bool = False,
    ):
        """
        Decorator factory — wraps a synchronous agent function.

        Args:
            agent_id:         Unique name for this agent
            compliance_level: "standard", "high", or "critical"
            capture_state:    If True, captures system state snapshots
        """

        def decorator(func):
            @wraps(func)
            def wrapper(*args, **kwargs):
                if not self.enabled:
                    return func(*args, **kwargs)

                # A killed agent must not start another run until it is revived.
                if self._transport.is_killed(agent_id):
                    raise AgentKilledException(agent_id, "agent_previously_killed", 1.0)

                start_time = time.time()

                # Extract task description from first arg or 'task' kwarg
                task_description = (
                    kwargs.get("task")
                    or kwargs.get("prompt")
                    or kwargs.get("input")
                    or (str(args[0]) if args else "")
                )

                # Create trace object
                trace = TraceLog(
                    agent_id=agent_id,
                    session_id=self._session_id,
                    prompt_received=str(task_description),
                    input_data_hash=self._hash(str(task_description)),
                )

                # Set as active trace for this context
                token = _active_trace.set(trace)

                try:
                    result = func(*args, **kwargs)

                    # Record successful completion
                    trace.execution_time_ms = int(
                        (time.time() - start_time) * 1000
                    )
                    trace.final_output = str(result)
                    trace.output_data_hash = self._hash(str(result))
                    trace.status = "completed"

                    return result

                except AgentKilledException:
                    # Re-raise kill exceptions — don't swallow them
                    raise

                except Exception as e:
                    trace.error = str(e)
                    trace.status = "error"
                    trace.execution_time_ms = int(
                        (time.time() - start_time) * 1000
                    )
                    raise

                finally:
                    # Reset context
                    _active_trace.reset(token)

                    # ALWAYS send trace — even on error, even if killed
                    response = self._transport.send_sync(trace)

                    # Check if engine wants to kill this agent
                    if response and response.get("kill"):
                        raise AgentKilledException(
                            agent_id=agent_id,
                            reason=response.get(
                                "kill_reason", "anomaly detected"
                            ),
                            anomaly_score=response.get(
                                "anomaly_score", 0.0
                            ),
                        )

            return wrapper

        return decorator

    # ── Async decorator ───────────────────────────────────────────

    def awatch(
        self,
        agent_id: str,
        compliance_level: str = "standard",
        capture_state: bool = False,
    ):
        """
        Decorator factory — wraps an async agent function.

        Usage:
            @tracer.awatch(agent_id="async_agent")
            async def my_agent(task: str):
                return await do_work(task)
        """

        def decorator(func):
            @wraps(func)
            async def wrapper(*args, **kwargs):
                if not self.enabled:
                    return await func(*args, **kwargs)

                if await self._transport.is_killed_async(agent_id):
                    raise AgentKilledException(agent_id, "agent_previously_killed", 1.0)

                start_time = time.time()

                task_description = (
                    kwargs.get("task")
                    or kwargs.get("prompt")
                    or kwargs.get("input")
                    or (str(args[0]) if args else "")
                )

                # Create trace object
                trace = TraceLog(
                    agent_id=agent_id,
                    session_id=self._session_id,
                    prompt_received=str(task_description),
                    input_data_hash=self._hash(str(task_description)),
                )

                # Set as active trace for this context
                token = _active_trace.set(trace)

                try:
                    result = await func(*args, **kwargs)

                    trace.execution_time_ms = int(
                        (time.time() - start_time) * 1000
                    )
                    trace.final_output = str(result)
                    trace.output_data_hash = self._hash(str(result))
                    trace.status = "completed"

                    return result

                except AgentKilledException:
                    raise

                except Exception as e:
                    trace.error = str(e)
                    trace.status = "error"
                    trace.execution_time_ms = int(
                        (time.time() - start_time) * 1000
                    )
                    raise

                finally:
                    # Reset context
                    _active_trace.reset(token)

                    response = await self._transport.send_async(trace)

                    if response and response.get("kill"):
                        raise AgentKilledException(
                            agent_id=agent_id,
                            reason=response.get(
                                "kill_reason", "anomaly detected"
                            ),
                            anomaly_score=response.get(
                                "anomaly_score", 0.0
                            ),
                        )

            return wrapper

        return decorator

    # ── Manual action logger ──────────────────────────────────────

    def log_action(
        self,
        trace: TraceLog,
        action_type: str,
        target: str,
        payload=None,
        success: bool = True,
        duration_ms: int | None = None,
    ):
        """
        Manually log a specific action to a trace.
        Used by interceptors (LangChain, AutoGen, etc.)
        """
        trace.actions_taken.append(
            ActionLog(
                action_type=action_type,
                target=target,
                payload=payload,
                timestamp=datetime.utcnow(),
                success=success,
                duration_ms=duration_ms,
            )
        )

    # ── Helpers ───────────────────────────────────────────────────

    def _hash(self, data: str) -> str:
        """SHA-256 hash, first 16 chars for tamper-proof auditing."""
        return hashlib.sha256(data.encode()).hexdigest()[:16]


# ── Global default instance ─────────────────────────────────────
# Users import this directly: from aegistrace import tracer
tracer = AegisTracer()
