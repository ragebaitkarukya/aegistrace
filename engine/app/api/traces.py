"""
Trace API endpoints.
Receives traces from SDK, stores, scores, and broadcasts.
"""

import json
import uuid
from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from app.db.database import get_db, TraceRecord, AgentRecord, AlertRecord
from app.services.anomaly import score_trace, get_severity
from app.services.websocket_manager import manager
from app.services.kill_switch import kill_switch
from app.config import settings

router = APIRouter()


# ── Request / Response schemas ────────────────────────────────────


class TraceInput(BaseModel):
    """Incoming trace from the SDK."""

    trace_id: str = Field(default_factory=lambda: f"tr_{uuid.uuid4().hex[:8]}")
    agent_id: str
    session_id: str = ""
    timestamp: Optional[str] = None

    prompt_received: str = ""
    reasoning_chain: list = Field(default_factory=list)
    model_used: Optional[str] = None
    confidence_score: Optional[float] = None

    actions_taken: list = Field(default_factory=list)
    tools_invoked: list = Field(default_factory=list)

    system_state_before: Optional[dict] = None
    system_state_after: Optional[dict] = None
    input_data_hash: Optional[str] = None
    output_data_hash: Optional[str] = None
    execution_time_ms: Optional[int] = None

    anomaly_score: float = 0.0
    anomaly_reasons: list = Field(default_factory=list)
    status: str = "pending"

    killed_at: Optional[str] = None
    kill_reason: Optional[str] = None
    final_output: Optional[str] = None
    error: Optional[str] = None


class TraceResponse(BaseModel):
    received: bool
    trace_id: str
    anomaly_score: float
    anomaly_reasons: list[str] = Field(default_factory=list)
    severity: str
    kill: bool
    kill_reason: Optional[str] = None


# ── Endpoints ─────────────────────────────────────────────────────


@router.post("/traces", response_model=TraceResponse)
async def ingest_trace(trace_input: TraceInput, db: Session = Depends(get_db)):
    """
    Receive a trace from the SDK, score it, store it, and broadcast.
    """

    # 1. Score the trace for anomalies
    trace_dict = trace_input.model_dump()
    anomaly_score, anomaly_reasons = score_trace(trace_dict)
    severity = get_severity(anomaly_score)

    # 2. Check if agent is already killed
    should_kill = False
    kill_reason = None

    if kill_switch.is_killed(trace_input.agent_id):
        should_kill = True
        kill_reason = "agent_previously_killed"
    elif anomaly_score >= settings.kill_threshold:
        should_kill = True
        kill_reason = "anomaly_score_exceeded_threshold"
        kill_switch.kill(trace_input.agent_id, kill_reason)

    # 3. Determine final status
    if should_kill:
        final_status = "killed"
    elif trace_input.status == "error":
        final_status = "error"
    elif anomaly_score >= settings.warning_threshold:
        final_status = "flagged"
    elif trace_input.status == "completed":
        final_status = "clean"
    else:
        final_status = trace_input.status

    # 4. Store trace in database
    record = TraceRecord(
        trace_id=trace_input.trace_id,
        agent_id=trace_input.agent_id,
        session_id=trace_input.session_id,
        timestamp=datetime.fromisoformat(trace_input.timestamp)
        if trace_input.timestamp
        else datetime.utcnow(),
        prompt_received=trace_input.prompt_received,
        reasoning_chain=json.dumps(trace_input.reasoning_chain),
        model_used=trace_input.model_used,
        confidence_score=trace_input.confidence_score,
        actions_taken=json.dumps(trace_input.actions_taken),
        tools_invoked=json.dumps(trace_input.tools_invoked),
        system_state_before=json.dumps(trace_input.system_state_before)
        if trace_input.system_state_before
        else None,
        system_state_after=json.dumps(trace_input.system_state_after)
        if trace_input.system_state_after
        else None,
        input_data_hash=trace_input.input_data_hash,
        output_data_hash=trace_input.output_data_hash,
        execution_time_ms=trace_input.execution_time_ms,
        anomaly_score=anomaly_score,
        anomaly_reasons=json.dumps(anomaly_reasons),
        status=final_status,
        killed_at=datetime.utcnow() if should_kill else None,
        kill_reason=kill_reason,
        final_output=trace_input.final_output,
        error=trace_input.error,
    )
    db.add(record)

    # 5. Update agent stats
    agent = db.query(AgentRecord).filter_by(agent_id=trace_input.agent_id).first()
    if not agent:
        agent = AgentRecord(
            agent_id=trace_input.agent_id,
            first_seen=datetime.utcnow(),
        )
        db.add(agent)

    agent.last_seen = datetime.utcnow()
    agent.total_runs = (agent.total_runs or 0) + 1
    if trace_input.status == "error":
        agent.total_errors = (agent.total_errors or 0) + 1
    if should_kill:
        agent.total_killed = (agent.total_killed or 0) + 1

    # Rolling average for anomaly score
    if agent.total_runs > 1:
        agent.avg_anomaly_score = round(
            (
                (agent.avg_anomaly_score or 0) * (agent.total_runs - 1)
                + anomaly_score
            )
            / agent.total_runs,
            4,
        )
    else:
        agent.avg_anomaly_score = anomaly_score

    # 6. Create alert if needed
    if anomaly_score >= settings.warning_threshold:
        alert = AlertRecord(
            alert_id=f"alt_{uuid.uuid4().hex[:8]}",
            trace_id=trace_input.trace_id,
            agent_id=trace_input.agent_id,
            severity=severity,
            anomaly_score=anomaly_score,
            reasons=json.dumps(anomaly_reasons),
        )
        db.add(alert)

    db.commit()

    # 7. Broadcast to dashboard via WebSocket
    await manager.broadcast(
        "trace_received",
        {
            "trace_id": trace_input.trace_id,
            "agent_id": trace_input.agent_id,
            "anomaly_score": anomaly_score,
            "severity": severity,
            "status": final_status,
            "prompt_preview": trace_input.prompt_received[:60],
            "execution_time_ms": trace_input.execution_time_ms,
            "timestamp": datetime.utcnow().isoformat(),
        },
    )

    # If alert was created, also broadcast that
    if anomaly_score >= settings.warning_threshold:
        await manager.broadcast(
            "alert_triggered",
            {
                "alert_id": alert.alert_id,
                "trace_id": trace_input.trace_id,
                "agent_id": trace_input.agent_id,
                "severity": severity,
                "anomaly_score": anomaly_score,
                "reasons": anomaly_reasons,
            },
        )

    if should_kill:
        await manager.broadcast(
            "agent_killed",
            {
                "agent_id": trace_input.agent_id,
                "trace_id": trace_input.trace_id,
                "reason": kill_reason,
                "timestamp": datetime.utcnow().isoformat(),
            },
        )

    return TraceResponse(
        received=True,
        trace_id=trace_input.trace_id,
        anomaly_score=anomaly_score,
        anomaly_reasons=anomaly_reasons,
        severity=severity,
        kill=should_kill,
        kill_reason=kill_reason,
    )


@router.get("/traces")
def list_traces(
    agent_id: Optional[str] = None,
    status: Optional[str] = None,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
    limit: int = Query(default=100, le=1000),
    offset: int = 0,
    db: Session = Depends(get_db),
):
    """Query traces with optional filters."""
    query = db.query(TraceRecord).order_by(TraceRecord.timestamp.desc())

    if agent_id:
        query = query.filter(TraceRecord.agent_id == agent_id)
    if status:
        query = query.filter(TraceRecord.status == status)
    if start_date:
        query = query.filter(TraceRecord.timestamp >= start_date)
    if end_date:
        query = query.filter(TraceRecord.timestamp <= end_date)

    traces = query.offset(offset).limit(limit).all()

    return [
        {
            "trace_id": t.trace_id,
            "agent_id": t.agent_id,
            "session_id": t.session_id,
            "timestamp": t.timestamp.isoformat() if t.timestamp else None,
            "prompt_received": t.prompt_received,
            "reasoning_chain": json.loads(t.reasoning_chain or "[]"),
            "model_used": t.model_used,
            "actions_taken": json.loads(t.actions_taken or "[]"),
            "tools_invoked": json.loads(t.tools_invoked or "[]"),
            "input_data_hash": t.input_data_hash,
            "output_data_hash": t.output_data_hash,
            "execution_time_ms": t.execution_time_ms,
            "anomaly_score": t.anomaly_score,
            "anomaly_reasons": json.loads(t.anomaly_reasons or "[]"),
            "status": t.status,
            "final_output": t.final_output,
            "error": t.error,
        }
        for t in traces
    ]


@router.get("/traces/{trace_id}")
def get_trace(trace_id: str, db: Session = Depends(get_db)):
    """Get a single trace by ID."""
    t = db.query(TraceRecord).filter_by(trace_id=trace_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Trace not found")

    return {
        "trace_id": t.trace_id,
        "agent_id": t.agent_id,
        "session_id": t.session_id,
        "timestamp": t.timestamp.isoformat() if t.timestamp else None,
        "prompt_received": t.prompt_received,
        "reasoning_chain": json.loads(t.reasoning_chain or "[]"),
        "model_used": t.model_used,
        "confidence_score": t.confidence_score,
        "actions_taken": json.loads(t.actions_taken or "[]"),
        "tools_invoked": json.loads(t.tools_invoked or "[]"),
        "system_state_before": json.loads(t.system_state_before or "null"),
        "system_state_after": json.loads(t.system_state_after or "null"),
        "input_data_hash": t.input_data_hash,
        "output_data_hash": t.output_data_hash,
        "execution_time_ms": t.execution_time_ms,
        "anomaly_score": t.anomaly_score,
        "anomaly_reasons": json.loads(t.anomaly_reasons or "[]"),
        "status": t.status,
        "killed_at": t.killed_at.isoformat() if t.killed_at else None,
        "kill_reason": t.kill_reason,
        "final_output": t.final_output,
        "error": t.error,
    }
