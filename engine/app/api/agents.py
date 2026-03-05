"""
Agent API endpoints.
Provides agent listing, statistics, and per-agent trace history.
"""

import json
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.database import get_db, AgentRecord, TraceRecord

router = APIRouter()


@router.get("/agents")
def list_agents(db: Session = Depends(get_db)):
    """List all registered agents with their stats."""
    agents = db.query(AgentRecord).order_by(AgentRecord.last_seen.desc()).all()

    return [
        {
            "agent_id": a.agent_id,
            "first_seen": a.first_seen.isoformat() if a.first_seen else None,
            "last_seen": a.last_seen.isoformat() if a.last_seen else None,
            "total_runs": a.total_runs,
            "total_errors": a.total_errors,
            "total_killed": a.total_killed,
            "avg_anomaly_score": round(a.avg_anomaly_score or 0, 4),
            "compliance_level": a.compliance_level,
            "error_rate": round(
                (a.total_errors / a.total_runs * 100) if a.total_runs else 0, 1
            ),
        }
        for a in agents
    ]


@router.get("/agents/{agent_id}/summary")
def get_agent_summary(agent_id: str, db: Session = Depends(get_db)):
    """Get detailed statistics for a specific agent."""
    agent = db.query(AgentRecord).filter_by(agent_id=agent_id).first()
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")

    # Compute average execution time from traces
    avg_exec = (
        db.query(func.avg(TraceRecord.execution_time_ms))
        .filter(TraceRecord.agent_id == agent_id)
        .scalar()
    )

    # Recent anomaly scores for trend
    recent_traces = (
        db.query(TraceRecord.anomaly_score, TraceRecord.timestamp)
        .filter(TraceRecord.agent_id == agent_id)
        .order_by(TraceRecord.timestamp.desc())
        .limit(50)
        .all()
    )

    return {
        "agent_id": agent.agent_id,
        "first_seen": agent.first_seen.isoformat() if agent.first_seen else None,
        "last_seen": agent.last_seen.isoformat() if agent.last_seen else None,
        "total_runs": agent.total_runs,
        "total_errors": agent.total_errors,
        "total_killed": agent.total_killed,
        "avg_anomaly_score": round(agent.avg_anomaly_score or 0, 4),
        "avg_execution_ms": round(avg_exec, 0) if avg_exec else None,
        "error_rate": round(
            (agent.total_errors / agent.total_runs * 100)
            if agent.total_runs
            else 0,
            1,
        ),
        "compliance_level": agent.compliance_level,
        "recent_anomaly_trend": [
            {
                "score": t.anomaly_score,
                "timestamp": t.timestamp.isoformat() if t.timestamp else None,
            }
            for t in recent_traces
        ],
    }


@router.get("/agents/{agent_id}/traces")
def get_agent_traces(
    agent_id: str,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    """Get all traces for a specific agent."""
    traces = (
        db.query(TraceRecord)
        .filter(TraceRecord.agent_id == agent_id)
        .order_by(TraceRecord.timestamp.desc())
        .limit(limit)
        .all()
    )

    if not traces:
        # Check if agent even exists
        agent = db.query(AgentRecord).filter_by(agent_id=agent_id).first()
        if not agent:
            raise HTTPException(status_code=404, detail="Agent not found")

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
