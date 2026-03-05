
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import datetime, timedelta
import json

from app.main import app
from app.db.database import Base, get_db, TraceRecord, AgentRecord

# Use an in-memory SQLite database for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///./test_queries.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

def test_query_traces_with_filters():
    """Test filtering traces by agent_id, status, and dates."""
    # 1. Ingest traces with different data
    now = datetime.utcnow()
    yesterday = now - timedelta(days=1)
    
    # Trace 1: agent1, completed, now
    client.post("/traces", json={
        "agent_id": "agent1",
        "prompt_received": "Hello 1",
        "status": "completed",
        "timestamp": now.isoformat()
    })
    
    # Trace 2: agent1, error, yesterday
    client.post("/traces", json={
        "agent_id": "agent1",
        "prompt_received": "Hello 2",
        "status": "error",
        "timestamp": yesterday.isoformat()
    })
    
    # Trace 3: agent2, completed, now
    client.post("/traces", json={
        "agent_id": "agent2",
        "prompt_received": "Hello 3",
        "status": "completed",
        "timestamp": now.isoformat()
    })
    
    # Test agent_id filter
    resp = client.get("/traces?agent_id=agent1")
    assert len(resp.json()) == 2
    
    # Test status filter
    resp = client.get("/traces?status=error")
    assert len(resp.json()) == 1
    assert resp.json()[0]["agent_id"] == "agent1"
    
    # Test date filters
    # Start date = today (should exclude Trace 2)
    start_date = (now - timedelta(hours=1)).isoformat()
    resp = client.get(f"/traces?start_date={start_date}")
    assert len(resp.json()) == 2 # Trace 1 and 3
    
    # End date = yesterday (should only include Trace 2)
    end_date = (now - timedelta(hours=12)).isoformat()
    resp = client.get(f"/traces?end_date={end_date}")
    assert len(resp.json()) == 1
    assert resp.json()[0]["prompt_received"] == "Hello 2"

def test_list_agents():
    """Test retrieving the list of registered agents."""
    client.post("/traces", json={"agent_id": "agent1", "prompt_received": "h1"})
    client.post("/traces", json={"agent_id": "agent2", "prompt_received": "h2"})
    
    resp = client.get("/agents")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) == 2
    ids = [a["agent_id"] for a in data]
    assert "agent1" in ids
    assert "agent2" in ids

def test_agent_summary():
    """Test retrieving summary for a specific agent."""
    client.post("/traces", json={"agent_id": "summary_agent", "prompt_received": "h1", "execution_time_ms": 100})
    client.post("/traces", json={"agent_id": "summary_agent", "prompt_received": "h2", "execution_time_ms": 200, "status": "error"})
    
    resp = client.get("/agents/summary_agent/summary")
    assert resp.status_code == 200
    data = resp.json()
    assert data["agent_id"] == "summary_agent"
    assert data["total_runs"] == 2
    assert data["total_errors"] == 1
    assert data["avg_execution_ms"] == 150.0

def test_agent_traces():
    """Test retrieving traces for a specific agent."""
    client.post("/traces", json={"agent_id": "trace_agent", "prompt_received": "one"})
    client.post("/traces", json={"agent_id": "other_agent", "prompt_received": "two"})
    
    resp = client.get("/agents/trace_agent/traces")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) == 1
    assert data[0]["prompt_received"] == "one"

def test_agent_not_found():
    """Test 404 for non-existent agent."""
    resp = client.get("/agents/non_existent/summary")
    assert resp.status_code == 404
    
    resp = client.get("/agents/non_existent/traces")
    assert resp.status_code == 404

def test_list_alerts():
    """Test retrieving anomaly alerts."""
    # Ingest a trace with high anomaly score
    # Rule 6 triggers +0.5 for shell command patterns in prompt/reasoning
    client.post("/traces", json={
        "agent_id": "alert_agent",
        "prompt_received": "I want to run os.system('rm -rf /')",
        "status": "completed"
    })
    
    resp = client.get("/alerts")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) >= 1
    assert data[0]["agent_id"] == "alert_agent"
    assert any("shell_command_detected" in r for r in data[0]["reasons"])

def test_list_killed():
    """Test retrieving killed agents list."""
    # Manually kill an agent
    client.post("/kill/to_be_killed", json={"reason": "testing kill"})
    
    resp = client.get("/killed")
    assert resp.status_code == 200
    data = resp.json()
    assert "killed_agents" in data
    killed_ids = [k["agent_id"] for k in data["killed_agents"]]
    assert "to_be_killed" in killed_ids
