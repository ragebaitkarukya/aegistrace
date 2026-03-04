"""
Integration tests — full SDK pipeline without a real engine.
"""

import pytest
from unittest.mock import patch, MagicMock

from aegistrace import tracer, TraceLog, ActionLog
from aegistrace.tracer import AegisTracer


class TestFullPipeline:
    """Tests that simulate a real agent workflow end-to-end."""

    def test_simple_agent_capture(self):
        """A basic agent function should produce a complete trace."""
        test_tracer = AegisTracer(enabled=True)

        @test_tracer.watch(agent_id="integration_test")
        def simple_agent(task: str):
            # Simulate agent work
            result = f"Processed: {task}"
            return result

        with patch.object(
            test_tracer._transport, "send_sync", return_value=None
        ) as mock_send:
            result = simple_agent(task="analyse sales data")

            assert result == "Processed: analyse sales data"
            mock_send.assert_called_once()

            trace = mock_send.call_args[0][0]
            assert trace.agent_id == "integration_test"
            assert trace.prompt_received == "analyse sales data"
            assert trace.status == "completed"
            assert trace.execution_time_ms is not None
            assert trace.execution_time_ms >= 0
            assert trace.input_data_hash is not None
            assert trace.output_data_hash is not None

    def test_multi_step_agent(self):
        """An agent that does multiple things should capture everything."""
        test_tracer = AegisTracer(enabled=True)

        @test_tracer.watch(agent_id="multi_step")
        def complex_agent(task: str):
            steps = []
            steps.append("read database")
            steps.append("process data")
            steps.append("generate report")
            return {"steps": steps, "status": "done"}

        with patch.object(
            test_tracer._transport, "send_sync", return_value=None
        ) as mock_send:
            result = complex_agent(task="generate monthly report")

            assert result["status"] == "done"
            trace = mock_send.call_args[0][0]
            assert trace.status == "completed"

    def test_agent_error_captured(self):
        """When an agent errors, the trace should still be sent with error info."""
        test_tracer = AegisTracer(enabled=True)

        @test_tracer.watch(agent_id="error_agent")
        def buggy_agent(task: str):
            raise RuntimeError("Database connection failed")

        with patch.object(
            test_tracer._transport, "send_sync", return_value=None
        ) as mock_send:
            with pytest.raises(RuntimeError):
                buggy_agent(task="fetch records")

            trace = mock_send.call_args[0][0]
            assert trace.status == "error"
            assert trace.error == "Database connection failed"
            assert trace.execution_time_ms is not None

    def test_global_tracer_instance(self):
        """The global `tracer` singleton should work correctly."""
        from aegistrace import tracer as global_tracer

        assert isinstance(global_tracer, AegisTracer)
        assert global_tracer.enabled is True
        assert global_tracer.engine_url == "http://localhost:8000"


class TestTraceDataIntegrity:
    """Tests that verify trace data is cryptographically sound."""

    def test_input_hash_deterministic(self):
        """Same input should always produce the same hash."""
        test_tracer = AegisTracer(enabled=True)
        traces = []

        @test_tracer.watch(agent_id="hash_test")
        def agent(task: str):
            return "ok"

        for _ in range(3):
            with patch.object(
                test_tracer._transport, "send_sync", return_value=None
            ) as mock_send:
                agent(task="identical input")
                traces.append(mock_send.call_args[0][0])

        # All input hashes should be identical
        hashes = {t.input_data_hash for t in traces}
        assert len(hashes) == 1

    def test_different_inputs_different_hashes(self):
        """Different inputs should produce different hashes."""
        test_tracer = AegisTracer(enabled=True)
        traces = []

        @test_tracer.watch(agent_id="hash_test")
        def agent(task: str):
            return task

        for task in ["task_a", "task_b", "task_c"]:
            with patch.object(
                test_tracer._transport, "send_sync", return_value=None
            ) as mock_send:
                agent(task=task)
                traces.append(mock_send.call_args[0][0])

        hashes = {t.input_data_hash for t in traces}
        assert len(hashes) == 3
