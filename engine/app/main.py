"""
AegisTrace Engine — FastAPI Application Entry Point.
"""

from contextlib import asynccontextmanager
from datetime import datetime

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.config import settings
from app.db.database import create_tables, engine as db_engine, SessionLocal
from app.api import traces, agents, alerts, reports
from app.services.websocket_manager import manager


# ── Lifespan ─────────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize database on startup."""
    create_tables()
    print("=" * 50)
    print("  AegisTrace Engine v0.1.0")
    print(f"  Database: {settings.database_url}")
    print(f"  Kill threshold: {settings.kill_threshold}")
    print(f"  Dashboard CORS: {settings.dashboard_origin}")
    print("=" * 50)
    yield


# ── Create FastAPI app ────────────────────────────────────────────

app = FastAPI(
    title="AegisTrace Engine",
    description="Local AI Agent Observability & Audit Engine. "
    "Zero cloud. Zero telemetry.",
    version="0.1.0",
    lifespan=lifespan,
)

# ── CORS — allow dashboard access ────────────────────────────────

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.dashboard_origin,
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register API routers ─────────────────────────────────────────

app.include_router(traces.router, tags=["traces"])
app.include_router(agents.router, tags=["agents"])
app.include_router(alerts.router, tags=["alerts"])
app.include_router(reports.router, tags=["reports"])


@app.get("/health", tags=["system"])
def health_check():
    """Engine health check."""
    db = SessionLocal()
    try:
        from app.db.database import TraceRecord

        trace_count = db.query(TraceRecord).count()
    except Exception:
        trace_count = 0
    finally:
        db.close()

    return {
        "status": "running",
        "version": "0.1.0",
        "traces_stored": trace_count,
        "kill_threshold": settings.kill_threshold,
        "timestamp": datetime.utcnow().isoformat(),
    }


# ── WebSocket endpoint ──────────────────────────────────────────


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """
    Real-time WebSocket connection for the dashboard.
    Sends trace_received, alert_triggered, agent_killed events.
    """
    await manager.connect(websocket)
    try:
        while True:
            # Keep connection alive — wait for any incoming message
            data = await websocket.receive_text()
            # Client can send ping/pong or commands here in the future
    except WebSocketDisconnect:
        manager.disconnect(websocket)
