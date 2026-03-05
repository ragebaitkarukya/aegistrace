"""
Framework-specific interceptors.
These plug into LangChain, AutoGen, etc. without changing user code.
"""

from datetime import datetime
from typing import Any, Dict, List, Optional, Union

from .schema import TraceLog, ActionLog

# ── Guard imports ─────────────────────────────────────────────────
# LangChain is an optional dependency — only fail when actually used.
try:
    from langchain_core.callbacks.base import BaseCallbackHandler

    _HAS_LANGCHAIN = True
except ImportError:
    _HAS_LANGCHAIN = False
    BaseCallbackHandler = object  # type: ignore[misc,assignment]


def _now() -> str:
    return datetime.utcnow().strftime("%H:%M:%S.%f")[:-3]


# ═══════════════════════════════════════════════════════════════════
#  LangChain Callback Handler
# ═══════════════════════════════════════════════════════════════════


class AegisLangChainCallback(BaseCallbackHandler):  # type: ignore[misc]
    """
    LangChain callback handler for AegisTrace.

    Usage:
        from aegistrace.interceptors import AegisLangChainCallback
        from aegistrace.schema import TraceLog

        trace = TraceLog(agent_id="my_agent", prompt_received="task here")
        callback = AegisLangChainCallback(trace)

        # Pass to your LangChain agent:
        agent.run(task, callbacks=[callback])
    """

    def __init__(self, trace: TraceLog):
        if not _HAS_LANGCHAIN:
            raise ImportError(
                "LangChain is required for AegisLangChainCallback. "
                "Install it with: pip install langchain"
            )
        super().__init__()
        self.trace = trace
        self._step_count = 0

    # ── LLM Events ────────────────────────────────────────────────

    def on_llm_start(
        self,
        serialized: Dict[str, Any],
        prompts: List[str],
        **kwargs: Any,
    ) -> None:
        """Called when LangChain sends a prompt to the LLM."""
        self._step_count += 1
        model_name = serialized.get("name", "unknown_model")
        self.trace.model_used = model_name
        self.trace.reasoning_chain.append(
            f"[{_now()}] Step {self._step_count}: LLM call to {model_name}"
        )
        self.trace.actions_taken.append(
            ActionLog(
                action_type="llm_call",
                target=model_name,
                payload={
                    "prompt_preview": prompts[0][:200] if prompts else ""
                },
                timestamp=datetime.utcnow(),
                success=True,
            )
        )

    def on_llm_end(self, response: Any, **kwargs: Any) -> None:
        """Called when LLM responds."""
        if hasattr(response, "generations") and response.generations:
            output_preview = str(response.generations[0][0].text)[:200]
            self.trace.reasoning_chain.append(
                f"[{_now()}] LLM response received: {output_preview}"
            )

    def on_llm_error(self, error: Exception, **kwargs: Any) -> None:
        """Called when LLM throws an error."""
        self.trace.reasoning_chain.append(
            f"[{_now()}] LLM ERROR: {str(error)}"
        )
        self.trace.error = str(error)

    # ── Tool / Action Events ──────────────────────────────────────

    def on_tool_start(
        self,
        serialized: Dict[str, Any],
        input_str: str,
        **kwargs: Any,
    ) -> None:
        """Called when agent starts using a tool."""
        tool_name = serialized.get("name", "unknown_tool")
        self.trace.tools_invoked.append(tool_name)
        self.trace.reasoning_chain.append(
            f"[{_now()}] Tool invoked: {tool_name} | Input: {input_str[:100]}"
        )

    def on_tool_end(self, output: str, **kwargs: Any) -> None:
        """Called when tool returns its result."""
        self.trace.reasoning_chain.append(
            f"[{_now()}] Tool output: {str(output)[:100]}"
        )

    def on_tool_error(self, error: Exception, **kwargs: Any) -> None:
        """Called when tool throws an error."""
        self.trace.reasoning_chain.append(
            f"[{_now()}] Tool ERROR: {str(error)}"
        )

    # ── Agent Action Events ───────────────────────────────────────

    def on_agent_action(self, action: Any, **kwargs: Any) -> None:
        """Called when agent decides to take an action."""
        self.trace.actions_taken.append(
            ActionLog(
                action_type="tool_call",
                target=action.tool,
                payload={"input": str(action.tool_input)[:500]},
                timestamp=datetime.utcnow(),
                success=True,
            )
        )

    def on_agent_finish(self, finish: Any, **kwargs: Any) -> None:
        """Called when agent completes its task."""
        self.trace.reasoning_chain.append(
            f"[{_now()}] Agent finished. "
            f"Output: {str(finish.return_values)[:200]}"
        )

    # ── Chain Events ──────────────────────────────────────────────

    def on_chain_start(
        self,
        serialized: Dict[str, Any],
        inputs: Dict[str, Any],
        **kwargs: Any,
    ) -> None:
        """Called when a LangChain chain starts."""
        chain_name = serialized.get("name", "unknown_chain")
        self.trace.reasoning_chain.append(
            f"[{_now()}] Chain started: {chain_name}"
        )

    def on_chain_error(self, error: Exception, **kwargs: Any) -> None:
        """Called when chain throws an error."""
        self.trace.error = str(error)
        self.trace.status = "error"
        self.trace.reasoning_chain.append(
            f"[{_now()}] Chain ERROR: {str(error)}"
        )
