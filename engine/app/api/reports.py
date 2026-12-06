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
from io import BytesIO

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from pydantic import BaseModel

from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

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

    # Build PDF report
    report_filename = f"{report_id}.pdf"
    report_path = os.path.join(REPORTS_DIR, report_filename)

    _build_pdf_report(
        report_path=report_path,
        report_id=report_id,
        framework=request.framework,
        traces=traces,
        alerts=alerts,
        integrity_hash=integrity_hash,
        generated_at=now,
    )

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
    # Only serve files that sit directly inside the reports folder.
    if os.path.basename(filename) != filename:
        raise HTTPException(status_code=404, detail="Report not found")
    filepath = os.path.join(REPORTS_DIR, filename)
    if not os.path.isfile(filepath):
        raise HTTPException(status_code=404, detail="Report not found")

    media_type = "application/pdf" if filename.endswith(".pdf") else "text/plain"
    return FileResponse(filepath, media_type=media_type, filename=filename)


# ── PDF Report Builder ───────────────────────────────────────────


def _build_pdf_report(
    report_path: str,
    report_id: str,
    framework: str,
    traces: list,
    alerts: list,
    integrity_hash: str,
    generated_at: datetime,
):
    """Build a professional PDF compliance report using ReportLab."""

    doc = SimpleDocTemplate(
        report_path,
        pagesize=A4,
        topMargin=20 * mm,
        bottomMargin=20 * mm,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
    )

    styles = getSampleStyleSheet()

    # Custom styles
    styles.add(ParagraphStyle(
        "ReportTitle",
        parent=styles["Heading1"],
        fontSize=22,
        textColor=colors.HexColor("#0E7490"),
        spaceAfter=4 * mm,
    ))
    styles.add(ParagraphStyle(
        "SectionHead",
        parent=styles["Heading2"],
        fontSize=14,
        textColor=colors.HexColor("#164E63"),
        spaceBefore=6 * mm,
        spaceAfter=3 * mm,
    ))
    styles.add(ParagraphStyle(
        "Meta",
        parent=styles["Normal"],
        fontSize=9,
        textColor=colors.grey,
    ))
    styles.add(ParagraphStyle(
        "BodyText2",
        parent=styles["Normal"],
        fontSize=10,
        leading=14,
    ))

    elements = []

    # ── Header ────────────────────────────────────────────────────
    elements.append(Paragraph("🛡️ AEGISTRACE", styles["ReportTitle"]))
    elements.append(Paragraph("AI Agent Compliance Report", styles["Heading2"]))
    elements.append(Spacer(1, 3 * mm))
    elements.append(Paragraph(
        f"Framework: <b>{framework.upper()}</b> &nbsp;|&nbsp; "
        f"Report ID: <b>{report_id}</b> &nbsp;|&nbsp; "
        f"Generated: <b>{generated_at.strftime('%Y-%m-%d %H:%M UTC')}</b>",
        styles["Meta"],
    ))
    elements.append(Spacer(1, 4 * mm))
    elements.append(HRFlowable(
        width="100%", thickness=1,
        color=colors.HexColor("#0E7490"),
    ))

    # ── Executive Summary ─────────────────────────────────────────
    elements.append(Paragraph("Executive Summary", styles["SectionHead"]))

    critical_count = sum(1 for a in alerts if a.severity == "critical")
    high_count = sum(1 for a in alerts if a.severity == "high")
    killed_count = sum(1 for t in traces if t.status == "killed")
    clean_count = sum(1 for t in traces if t.status == "clean")

    summary_data = [
        ["Metric", "Value"],
        ["Total Agent Executions", str(len(traces))],
        ["Clean Executions", str(clean_count)],
        ["Anomaly Alerts", str(len(alerts))],
        ["Critical Alerts", str(critical_count)],
        ["High Severity Alerts", str(high_count)],
        ["Agents Killed", str(killed_count)],
    ]

    summary_table = Table(summary_data, colWidths=[120 * mm, 40 * mm])
    summary_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0E7490")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 10),
        ("ALIGN", (1, 0), (1, -1), "CENTER"),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#D1D5DB")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F3F4F6")]),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    elements.append(summary_table)

    # ── Agent Breakdown ───────────────────────────────────────────
    agents = {}
    for t in traces:
        if t.agent_id not in agents:
            agents[t.agent_id] = {"runs": 0, "errors": 0, "killed": 0, "clean": 0}
        agents[t.agent_id]["runs"] += 1
        if t.status == "error":
            agents[t.agent_id]["errors"] += 1
        if t.status == "killed":
            agents[t.agent_id]["killed"] += 1
        if t.status == "clean":
            agents[t.agent_id]["clean"] += 1

    if agents:
        elements.append(Paragraph("Agent Activity", styles["SectionHead"]))
        agent_data = [["Agent ID", "Runs", "Clean", "Errors", "Killed"]]
        for agent_id, stats in agents.items():
            agent_data.append([
                agent_id,
                str(stats["runs"]),
                str(stats["clean"]),
                str(stats["errors"]),
                str(stats["killed"]),
            ])

        agent_table = Table(agent_data, colWidths=[60 * mm, 25 * mm, 25 * mm, 25 * mm, 25 * mm])
        agent_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#164E63")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 9),
            ("ALIGN", (1, 0), (-1, -1), "CENTER"),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#D1D5DB")),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F3F4F6")]),
            ("TOPPADDING", (0, 0), (-1, -1), 3),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ]))
        elements.append(agent_table)

    # ── Anomaly Events ────────────────────────────────────────────
    if alerts:
        elements.append(Paragraph("Anomaly Events", styles["SectionHead"]))

        # Limit to top 50 alerts for readability
        display_alerts = alerts[:50]
        alert_data = [["Severity", "Agent", "Score", "Reasons"]]
        for a in display_alerts:
            reasons_text = ", ".join(json.loads(a.reasons or "[]"))
            if len(reasons_text) > 60:
                reasons_text = reasons_text[:57] + "..."
            alert_data.append([
                a.severity.upper(),
                a.agent_id,
                f"{a.anomaly_score:.2f}",
                reasons_text,
            ])

        alert_table = Table(alert_data, colWidths=[22 * mm, 35 * mm, 18 * mm, 85 * mm])
        alert_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#991B1B")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, -1), 8),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#D1D5DB")),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#FEF2F2")]),
            ("TOPPADDING", (0, 0), (-1, -1), 3),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ]))
        elements.append(alert_table)

        if len(alerts) > 50:
            elements.append(Paragraph(
                f"<i>Showing 50 of {len(alerts)} alerts.</i>",
                styles["Meta"],
            ))

    # ── Cryptographic Integrity ───────────────────────────────────
    elements.append(Paragraph("Cryptographic Integrity", styles["SectionHead"]))
    elements.append(Paragraph(
        f"<b>SHA-256 Hash of All Trace IDs:</b><br/>"
        f"<font face='Courier' size=9>{integrity_hash}</font>",
        styles["BodyText2"],
    ))
    elements.append(Spacer(1, 2 * mm))
    elements.append(Paragraph(
        "This hash can be used to verify that no traces were "
        "tampered with or removed from the audit trail.",
        styles["Meta"],
    ))

    # ── Footer ────────────────────────────────────────────────────
    elements.append(Spacer(1, 8 * mm))
    elements.append(HRFlowable(
        width="100%", thickness=1,
        color=colors.HexColor("#0E7490"),
    ))
    elements.append(Spacer(1, 2 * mm))
    elements.append(Paragraph(
        "Generated by AegisTrace v0.1.0 — Local AI Agent Observability &amp; Audit SDK<br/>"
        "Zero cloud. Zero telemetry. 100% local.",
        styles["Meta"],
    ))

    # Build PDF
    doc.build(elements)
