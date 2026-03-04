"""
Unit tests for AegisTrace schema models.
"""

import pytest
from datetime import datetime
from aegistrace.schema import TraceLog, ActionLog


class TestActionLog:
    def test_create_basic(self):
        action = ActionLog(action_type="file_read", target="/tmp/test.txt")
        assert action.action_type == "file_read"
        assert action.target == "/tmp/test.txt"
        assert action.success is True
        assert action.payload is None
        assert action.duration_ms is None

    def test_create_with_payload(self):
        action = ActionLog(
            action_type="db_read",
            target="users",
            payload={"query": "SELECT * FROM users"},
            duration_ms=42,
        )
        assert action.payload["query"] == "SELECT * FROM users"
        assert action.duration_ms == 42

    def test_timestamp_auto_generated(self):
        action = ActionLog(action_type="api_call", target="https://example.com")
        assert isinstance(action.timestamp, datetime)

    def test_serialize_to_json(self):
        action = ActionLog(action_type="llm_call", target="gpt-4")
        data = action.model_dump(mode="json")
        assert data["action_type"] == "llm_call"
        assert "timestamp" in data


class TestTraceLog:
    def test_create_minimal(self):
        trace = TraceLog(agent_id="test_agent")
        assert trace.agent_id == "test_agent"
        assert trace.trace_id.startswith("tr_")
        assert trace.session_id.startswith("sess_")
        assert trace.status == "pending"
        assert trace.anomaly_score == 0.0

    def test_trace_id_format(self):
        trace = TraceLog(agent_id="test")
        assert len(trace.trace_id) == 11  # "tr_" + 8 hex chars

    def test_default_empty_lists(self):
        trace = TraceLog(agent_id="test")
        assert trace.reasoning_chain == []
        assert trace.actions_taken == []
        assert trace.tools_invoked == []
        assert trace.anomaly_reasons == []

    def test_cognitive_layer_fields(self):
        trace = TraceLog(
            agent_id="finance_agent",
            prompt_received="Calculate refund for order #4421",
            reasoning_chain=["Step 1: Retrieved order", "Step 2: Calculated refund"],
            model_used="llama-3-8b",
            confidence_score=0.94,
        )
        assert trace.prompt_received == "Calculate refund for order #4421"
        assert len(trace.reasoning_chain) == 2
        assert trace.model_used == "llama-3-8b"

    def test_operational_layer_fields(self):
        actions = [
            ActionLog(action_type="db_read", target="orders"),
            ActionLog(action_type="api_call", target="/payments/reverse"),
        ]
        trace = TraceLog(
            agent_id="test",
            actions_taken=actions,
            tools_invoked=["sql_query", "http_client"],
        )
        assert len(trace.actions_taken) == 2
        assert trace.tools_invoked == ["sql_query", "http_client"]

    def test_contextual_layer_fields(self):
        trace = TraceLog(
            agent_id="test",
            system_state_before={"balance": 5420.00},
            system_state_after={"balance": 5296.00},
            input_data_hash="a3f8abcd12345678",
            output_data_hash="c91d9876abcdef01",
            execution_time_ms=2341,
        )
        assert trace.system_state_before["balance"] == 5420.00
        assert trace.execution_time_ms == 2341

    def test_analysis_fields(self):
        trace = TraceLog(
            agent_id="test",
            anomaly_score=0.94,
            anomaly_reasons=["shell_command_detected"],
            status="killed",
            kill_reason="anomaly_score_exceeded_threshold",
        )
        assert trace.anomaly_score == 0.94
        assert trace.status == "killed"

    def test_full_serialization_roundtrip(self):
        trace = TraceLog(
            agent_id="roundtrip_test",
            prompt_received="test prompt",
            actions_taken=[
                ActionLog(action_type="file_read", target="test.py")
            ],
        )
        json_data = trace.model_dump(mode="json")
        restored = TraceLog(**json_data)
        assert restored.agent_id == trace.agent_id
        assert restored.trace_id == trace.trace_id
        assert len(restored.actions_taken) == 1

    def test_unique_trace_ids(self):
        traces = [TraceLog(agent_id="test") for _ in range(100)]
        ids = {t.trace_id for t in traces}
        assert len(ids) == 100, "All trace IDs should be unique"
