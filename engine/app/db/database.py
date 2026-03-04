"""
Database setup and SQLAlchemy models.
Handles all trace, agent, and alert persistence.
"""

import json
from datetime import datetime
from typing import Optional, Generator

from sqlalchemy import (
    create_engine,
    Column,
    Integer,
    String,
    Float,
    Text,
    DateTime,
    Boolean,
    Index,
)
from sqlalchemy.orm import declarative_base, sessionmaker, Session

from app.config import settings

# ── Database setup ────────────────────────────────────────────────

engine = create_engine(
    settings.database_url,
    connect_args={"check_same_thread": False}  # Required for SQLite
    if "sqlite" in settings.database_url
    else {},
    echo=False,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


# ── Models ────────────────────────────────────────────────────────


class TraceRecord(Base):
    """Complete record of one agent execution."""

    __tablename__ = "traces"

    id = Column(Integer, primary_key=True, autoincrement=True)
    trace_id = Column(String, unique=True, index=True, nullable=False)
    agent_id = Column(String, index=True, nullable=False)
    session_id = Column(String, index=True)
    timestamp = Column(DateTime, index=True, default=datetime.utcnow)

    # ── Cognitive Layer
    prompt_received = Column(Text, default="")
    reasoning_chain = Column(Text, default="[]")  # JSON array
    model_used = Column(String, nullable=True)
    confidence_score = Column(Float, nullable=True)

    # ── Operational Layer
    actions_taken = Column(Text, default="[]")  # JSON array of ActionLogs
    tools_invoked = Column(Text, default="[]")  # JSON array of strings

    # ── Contextual Layer
    system_state_before = Column(Text, nullable=True)  # JSON
    system_state_after = Column(Text, nullable=True)  # JSON
    input_data_hash = Column(String, nullable=True)
    output_data_hash = Column(String, nullable=True)
    execution_time_ms = Column(Integer, nullable=True)

    # ── AegisTrace Analysis
    anomaly_score = Column(Float, default=0.0)
    anomaly_reasons = Column(Text, default="[]")  # JSON array
    status = Column(String, default="pending", index=True)
    killed_at = Column(DateTime, nullable=True)
    kill_reason = Column(String, nullable=True)

    # ── Output
    final_output = Column(Text, nullable=True)
    error = Column(Text, nullable=True)


class AgentRecord(Base):
    """Agent registry with aggregated statistics."""

    __tablename__ = "agents"

    id = Column(Integer, primary_key=True, autoincrement=True)
    agent_id = Column(String, unique=True, index=True, nullable=False)
    first_seen = Column(DateTime, default=datetime.utcnow)
    last_seen = Column(DateTime, default=datetime.utcnow)
    total_runs = Column(Integer, default=0)
    total_errors = Column(Integer, default=0)
    total_killed = Column(Integer, default=0)
    avg_anomaly_score = Column(Float, default=0.0)
    compliance_level = Column(String, default="standard")
    metadata_json = Column(Text, default="{}")  # JSON


class AlertRecord(Base):
    """Anomaly alert records."""

    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, autoincrement=True)
    alert_id = Column(String, unique=True, index=True, nullable=False)
    trace_id = Column(String, index=True, nullable=False)
    agent_id = Column(String, index=True, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    severity = Column(String, default="warning")  # warning / high / critical
    anomaly_score = Column(Float, default=0.0)
    reasons = Column(Text, default="[]")  # JSON array
    status = Column(String, default="new")  # new / reviewed / false_positive
    reviewed_at = Column(DateTime, nullable=True)


# ── Index for compound queries
Index("ix_traces_agent_status", TraceRecord.agent_id, TraceRecord.status)
Index("ix_alerts_agent_severity", AlertRecord.agent_id, AlertRecord.severity)


# ── Helper functions ──────────────────────────────────────────────


def create_tables():
    """Create all tables in the database."""
    Base.metadata.create_all(bind=engine)


def get_db() -> Generator[Session, None, None]:
    """
    FastAPI dependency — yields a database session.
    Automatically closes when the request ends.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
