"""
Unit tests for AegisTrace tracer decorator.
"""

import pytest
from unittest.mock import patch, MagicMock

from aegistrace.tracer import AegisTracer, AgentKilledException
from aegistrace.schema import TraceLog


class TestAegisTracer:
    def setup_method(self):
        """Create a fresh tracer for each test — disabled transport."""
        self.tracer = AegisTracer(enabled=True)

    def test_decorator_returns_correct_value(self):
        """The decorated function should return its original value."""

        @self.tracer.watch(agent_id="test")
        def agent(task: str):
            return f"done: {task}"

        with patch.object(self.tracer._transport, "send_sync", return_value=None):
            result = agent(task="hello")
        assert result == "done: hello"

    def test_decorator_preserves_function_name(self):
        """@wraps should preserve the original function's metadata."""

        @self.tracer.watch(agent_id="test")
        def my_agent_function(task: str):
            return task

        assert my_agent_function.__name__ == "my_agent_function"

    def test_exception_propagates(self):
        """Exceptions from the wrapped function should not be swallowed."""

        @self.tracer.watch(agent_id="test")
        def failing_agent(task: str):
            raise ValueError("something broke")

        with patch.object(self.tracer._transport, "send_sync", return_value=None):
            with pytest.raises(ValueError, match="something broke"):
                failing_agent(task="will fail")

    def test_trace_sent_on_success(self):
        """Trace should be sent to the engine on successful execution."""

        @self.tracer.watch(agent_id="test")
        def agent(task: str):
            return "ok"

        with patch.object(
            self.tracer._transport, "send_sync", return_value=None
        ) as mock_send:
            agent(task="test")
            mock_send.assert_called_once()
            sent_trace = mock_send.call_args[0][0]
            assert isinstance(sent_trace, TraceLog)
            assert sent_trace.agent_id == "test"
            assert sent_trace.status == "completed"

    def test_trace_sent_on_error(self):
        """Trace should still be sent even when the agent raises an error."""

        @self.tracer.watch(agent_id="test")
        def failing_agent(task: str):
            raise RuntimeError("crash")

        with patch.object(
            self.tracer._transport, "send_sync", return_value=None
        ) as mock_send:
            with pytest.raises(RuntimeError):
                failing_agent(task="test")
            mock_send.assert_called_once()
            sent_trace = mock_send.call_args[0][0]
            assert sent_trace.status == "error"
            assert sent_trace.error == "crash"

    def test_kill_signal_raises_exception(self):
        """If engine says kill, the decorator should raise AgentKilledException."""

        @self.tracer.watch(agent_id="dangerous_agent")
        def agent(task: str):
            return "ok"

        kill_response = {
            "kill": True,
            "kill_reason": "shell_command_detected",
            "anomaly_score": 0.95,
        }

        with patch.object(
            self.tracer._transport, "send_sync", return_value=kill_response
        ):
            with pytest.raises(AgentKilledException) as exc_info:
                agent(task="test")
            assert exc_info.value.agent_id == "dangerous_agent"
            assert exc_info.value.anomaly_score == 0.95

    def test_disabled_tracer_passthrough(self):
        """When disabled, the decorator should be a no-op pass-through."""
        self.tracer.enabled = False

        @self.tracer.watch(agent_id="test")
        def agent(task: str):
            return f"result: {task}"

        result = agent(task="passthrough")
        assert result == "result: passthrough"

    def test_configure_changes_settings(self):
        """configure() should update tracer settings at runtime."""
        self.tracer.configure(
            engine_url="http://custom:9000",
            kill_threshold=0.5,
            enabled=False,
        )
        assert self.tracer.engine_url == "http://custom:9000"
        assert self.tracer.kill_threshold == 0.5
        assert self.tracer.enabled is False

    def test_hash_produces_consistent_output(self):
        """The _hash helper should return the same result for the same input."""
        h1 = self.tracer._hash("hello world")
        h2 = self.tracer._hash("hello world")
        assert h1 == h2
        assert len(h1) == 16

    def test_hash_different_for_different_input(self):
        h1 = self.tracer._hash("input_a")
        h2 = self.tracer._hash("input_b")
        assert h1 != h2

    def test_active_trace_context(self):
        """Active trace should be available inside the decorated function."""

        @self.tracer.watch(agent_id="context_test")
        def agent(task: str):
            active = self.tracer.get_active_trace()
            assert active.agent_id == "context_test"
            assert active.prompt_received == task
            return "ok"

        with patch.object(self.tracer._transport, "send_sync", return_value=None):
            agent(task="check context")

        # After execution, active trace should be None again
        assert self.tracer.active_trace is None

    def test_get_active_trace_fallback(self):
        """get_active_trace should return a dummy trace when called outside a decorator."""
        trace = self.tracer.get_active_trace()
        assert trace.agent_id == "unwrapped_agent"



class TestAgentKilledException:
    def test_exception_message(self):
        exc = AgentKilledException(
            agent_id="test_agent",
            reason="anomaly_detected",
            anomaly_score=0.91,
        )
        assert "test_agent" in str(exc)
        assert "0.91" in str(exc)

    def test_exception_attributes(self):
        exc = AgentKilledException(
            agent_id="agent_x",
            reason="shell_command",
            anomaly_score=0.88,
        )
        assert exc.agent_id == "agent_x"
        assert exc.reason == "shell_command"
        assert exc.anomaly_score == 0.88


def test_killed_agent_does_not_start_a_new_run(monkeypatch):
    """An agent on the engine's kill list must be blocked before its code runs."""
    from aegistrace.tracer import AegisTracer, AgentKilledException

    t = AegisTracer()
    monkeypatch.setattr(t._transport, "is_killed", lambda agent_id: agent_id == "rogue")
    ran = []

    @t.watch(agent_id="rogue")
    def agent(task: str):
        ran.append(task)

    with pytest.raises(AgentKilledException):
        agent("delete the logs")
    assert ran == []
