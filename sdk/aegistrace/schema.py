"""
Data schemas for AegisTrace trace objects.
Pydantic v2 models — these define the exact shape of every trace.
"""

from pydantic import BaseModel, Field, field_serializer
from typing import Optional, List, Any, Dict
from datetime import datetime
import uuid


class ActionLog(BaseModel):
    """
    Records a single discrete action the agent took.
    One TraceLog contains many ActionLogs.
    """
    action_type: str
    # Types: "file_read", "file_write", "file_delete",
    #        "db_read", "db_write", "api_call",
    #        "network_request", "tool_call", "llm_call"

    target: str
    # What was acted on: filename, URL, table name, tool name

    payload: Optional[Dict[str, Any]] = None
    # What data was involved — query params, file path, tool input

    timestamp: datetime = Field(default_factory=datetime.utcnow)
    success: bool = True
    duration_ms: Optional[int] = None

    @field_serializer("timestamp")
    @classmethod
    def serialize_dt(cls, v: datetime) -> str:
        return v.isoformat()


class TraceLog(BaseModel):
    """
    Complete record of one agent execution from start to finish.
    This is the core data object of the entire AegisTrace system.
    """

    # ── IDENTITY ──────────────────────────────────────────────────
    trace_id: str = Field(
        default_factory=lambda: f"tr_{uuid.uuid4().hex[:8]}"
    )
    agent_id: str
    session_id: str = Field(
        default_factory=lambda: f"sess_{uuid.uuid4().hex[:6]}"
    )
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    # ── COGNITIVE LAYER — WHY the agent decided what it decided ───
    prompt_received: str = ""
    reasoning_chain: List[str] = Field(default_factory=list)
    # Each string = one reasoning step: "Step 1: Retrieved order..."

    model_used: Optional[str] = None
    confidence_score: Optional[float] = None

    # ── OPERATIONAL LAYER — WHAT the agent actually did ───────────
    actions_taken: List[ActionLog] = Field(default_factory=list)
    tools_invoked: List[str] = Field(default_factory=list)

    # ── CONTEXTUAL LAYER — The environment when it happened ───────
    system_state_before: Optional[Dict[str, Any]] = None
    system_state_after: Optional[Dict[str, Any]] = None
    input_data_hash: Optional[str] = None
    output_data_hash: Optional[str] = None
    execution_time_ms: Optional[int] = None

    # ── AEGISTRACE ANALYSIS ───────────────────────────────────────
    anomaly_score: float = 0.0
    anomaly_reasons: List[str] = Field(default_factory=list)
    status: str = "pending"
    # Status values: pending, completed, clean, flagged, killed, error

    killed_at: Optional[datetime] = None
    kill_reason: Optional[str] = None

    final_output: Optional[Any] = None
    error: Optional[str] = None

    @field_serializer("timestamp", "killed_at")
    @classmethod
    def serialize_dt(cls, v: Optional[datetime]) -> Optional[str]:
        return v.isoformat() if v else None
