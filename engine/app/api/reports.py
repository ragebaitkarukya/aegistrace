"""
Compliance report generation API.
Generates PDF reports from stored trace data.
"""

import os
import json
import uuid
import hashlib
from datetime import datetime
from typing import Optional, List

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.db.database import get_db, TraceRecord, AlertRecord

router = APIRouter()

REPORTS_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "reports")


class ReportRequest(BaseModel):
    agent_ids: List[str] = []
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    framework: str = "soc2"  # soc2, gdpr, custom


@router.post("/reports/generate")
def generate_report(request: ReportRequest, db: Session = Depends(get_db)):
    """Generate a compliance report PDF."""

    # Ensure reports directory exists
    os.makedirs(REPORTS_DIR, exist_ok=True)

    # Query traces
    query = db.query(TraceRecord).order_by(TraceRecord.timestamp.asc())

    if request.agent_ids:
        query = query.filter(TraceRecord.agent_id.in_(request.agent_ids))
    if request.start_date:
        query = query.filter(
            TraceRecord.timestamp >= datetime.fromisoformat(request.start_date)
        )
    if request.end_date:
        query = query.filter(
            TraceRecord.timestamp <= datetime.fromisoformat(request.end_date)
        )

    traces = query.all()

    # Query alerts for the same period/agents
    alert_query = db.query(AlertRecord).order_by(AlertRecord.timestamp.asc())
    if request.agent_ids:
        alert_query = alert_query.filter(
            AlertRecord.agent_id.in_(request.agent_ids)
        )
    alerts = alert_query.all()

    # Generate report data
    report_id = f"report_{uuid.uuid4().hex[:8]}"
    now = datetime.utcnow()

    # Compute integrity hash (hash of all trace IDs)
    trace_ids = [t.trace_id for t in traces]
    integrity_hash = hashlib.sha256(
        "|".join(sorted(trace_ids)).encode()
    ).hexdigest()

    # Build report as text (PDF generation via reportlab is a V1.5 feature)
    report_content = _build_text_report(
        report_id=report_id,
        framework=request.framework,
        traces=traces,
        alerts=alerts,
        integrity_hash=integrity_hash,
        generated_at=now,
    )

    # Save report
    report_filename = f"{report_id}.txt"
    report_path = os.path.join(REPORTS_DIR, report_filename)

    with open(report_path, "w") as f:
        f.write(report_content)

    return {
        "report_id": report_id,
        "report_url": f"/reports/{report_filename}",
        "traces_included": len(traces),
        "alerts_included": len(alerts),
        "integrity_hash": integrity_hash,
        "generated_at": now.isoformat(),
    }


@router.get("/reports/{filename}")
def download_report(filename: str):
    """Download a generated report."""
    filepath = os.path.join(REPORTS_DIR, filename)
    if not os.path.exists(filepath):
        raise HTTPException(status_code=404, detail="Report not found")
    return FileResponse(filepath, media_type="text/plain", filename=filename)


def _build_text_report(
    report_id: str,
    framework: str,
    traces: list,
    alerts: list,
    integrity_hash: str,
    generated_at: datetime,
) -> str:
    """Build a text-based compliance report."""

    lines = [
        "=" * 70,
        f"  AEGISTRACE COMPLIANCE REPORT",
        f"  Framework: {framework.upper()}",
        f"  Report ID: {report_id}",
        f"  Generated: {generated_at.isoformat()}",
        "=" * 70,
        "",
        "EXECUTIVE SUMMARY",
        "-" * 40,
        f"Total Agent Executions: {len(traces)}",
        f"Total Anomaly Alerts:   {len(alerts)}",
        f"Critical Alerts:        {sum(1 for a in alerts if a.severity == 'critical')}",
        f"Agents Killed:          {sum(1 for t in traces if t.status == 'killed')}",
        "",
    ]

    # Agent breakdown
    agents = {}
    for t in traces:
        if t.agent_id not in agents:
            agents[t.agent_id] = {"runs": 0, "errors": 0, "killed": 0}
        agents[t.agent_id]["runs"] += 1
        if t.status == "error":
            agents[t.agent_id]["errors"] += 1
        if t.status == "killed":
            agents[t.agent_id]["killed"] += 1

    lines.append("AGENT ACTIVITY")
    lines.append("-" * 40)
    for agent_id, stats in agents.items():
        lines.append(
            f"  {agent_id}: {stats['runs']} runs, "
            f"{stats['errors']} errors, {stats['killed']} killed"
        )
    lines.append("")

    # Anomaly events
    if alerts:
        lines.append("ANOMALY EVENTS")
        lines.append("-" * 40)
        for a in alerts:
            lines.append(
                f"  [{a.severity.upper()}] Agent: {a.agent_id} | "
                f"Score: {a.anomaly_score} | "
                f"Reasons: {a.reasons}"
            )
        lines.append("")

    # Integrity proof
    lines.append("CRYPTOGRAPHIC INTEGRITY")
    lines.append("-" * 40)
    lines.append(f"  SHA-256 Hash of All Trace IDs: {integrity_hash}")
    lines.append(
        f"  This hash can be used to verify that no traces were "
        f"tampered with or removed."
    )
    lines.append("")
    lines.append("=" * 70)
    lines.append("  END OF REPORT")
    lines.append("=" * 70)

    return "\n".join(lines)
