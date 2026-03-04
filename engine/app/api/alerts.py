"""
Alert and kill switch API endpoints.
"""

import json
import uuid
from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.db.database import get_db, AlertRecord
from app.services.kill_switch import kill_switch
from app.services.websocket_manager import manager

router = APIRouter()


# ── Request schemas ───────────────────────────────────────────────


class ReviewInput(BaseModel):
    status: str  # "reviewed" or "false_positive"
    note: Optional[str] = None


class KillInput(BaseModel):
    reason: str = "manual kill by operator"


# ── Alert endpoints ──────────────────────────────────────────────


@router.get("/alerts")
def list_alerts(
    status: Optional[str] = None,
    severity: Optional[str] = None,
    agent_id: Optional[str] = None,
    limit: int = Query(default=100, le=1000),
    db: Session = Depends(get_db),
):
    """List all alerts with optional filters."""
    query = db.query(AlertRecord).order_by(AlertRecord.timestamp.desc())

    if status:
        query = query.filter(AlertRecord.status == status)
    if severity:
        query = query.filter(AlertRecord.severity == severity)
    if agent_id:
        query = query.filter(AlertRecord.agent_id == agent_id)

    alerts = query.limit(limit).all()

    return [
        {
            "alert_id": a.alert_id,
            "trace_id": a.trace_id,
            "agent_id": a.agent_id,
            "timestamp": a.timestamp.isoformat() if a.timestamp else None,
            "severity": a.severity,
            "anomaly_score": a.anomaly_score,
            "reasons": json.loads(a.reasons or "[]"),
            "status": a.status,
            "reviewed_at": a.reviewed_at.isoformat() if a.reviewed_at else None,
        }
        for a in alerts
    ]


@router.post("/alerts/{alert_id}/review")
def review_alert(
    alert_id: str,
    review: ReviewInput,
    db: Session = Depends(get_db),
):
    """Mark an alert as reviewed or false positive."""
    alert = db.query(AlertRecord).filter_by(alert_id=alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")

    alert.status = review.status
    alert.reviewed_at = datetime.utcnow()
    db.commit()

    return {
        "alert_id": alert.alert_id,
        "status": alert.status,
        "reviewed_at": alert.reviewed_at.isoformat(),
    }


# ── Kill switch endpoints ────────────────────────────────────────


@router.post("/kill/{agent_id}")
async def kill_agent(agent_id: str, body: KillInput):
    """Manually kill a running agent."""
    result = kill_switch.kill(agent_id, body.reason)

    # Broadcast kill event
    await manager.broadcast(
        "agent_killed",
        {
            "agent_id": agent_id,
            "reason": body.reason,
            "timestamp": datetime.utcnow().isoformat(),
        },
    )

    return result


@router.post("/revive/{agent_id}")
def revive_agent(agent_id: str):
    """Remove an agent from the killed state."""
    revived = kill_switch.revive(agent_id)
    if not revived:
        raise HTTPException(
            status_code=404, detail="Agent is not in killed state"
        )
    return {"revived": True, "agent_id": agent_id}


@router.get("/killed")
def list_killed_agents():
    """List all currently killed agents."""
    killed = kill_switch.killed_agents
    return {
        "killed_agents": [
            kill_switch.get_kill_info(agent_id) for agent_id in killed
        ]
    }
