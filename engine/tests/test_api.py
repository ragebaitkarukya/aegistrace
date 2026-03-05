
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import datetime
import json

from app.main import app
from app.db.database import Base, get_db, TraceRecord

# Use an in-memory SQLite database for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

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

def test_ingest_trace_success():
    """Test that a trace can be successfully ingested and stored."""
    trace_data = {
        "agent_id": "test_agent",
        "prompt_received": "Hello world",
        "status": "completed",
        "execution_time_ms": 123
    }
    
    response = client.post("/traces", json=trace_data)
    
    assert response.status_code == 200
    data = response.json()
    assert data["received"] is True
    assert "trace_id" in data
    
    # Verify in DB
    db = TestingSessionLocal()
    record = db.query(TraceRecord).filter_by(trace_id=data["trace_id"]).first()
    assert record is not None
    assert record.agent_id == "test_agent"
    assert record.prompt_received == "Hello world"
    assert record.execution_time_ms == 123
    db.close()

def test_list_traces():
    """Test that we can retrieve traces via API."""
    # First ingest a trace
    client.post("/traces", json={
        "agent_id": "query_test",
        "prompt_received": "Message 1",
        "status": "completed"
    })
    
    response = client.get("/traces?agent_id=query_test")
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 1
    assert data[0]["agent_id"] == "query_test"
    assert data[0]["prompt_received"] == "Message 1"

def test_get_single_trace():
    """Test retrieving a single trace by ID."""
    ingest_resp = client.post("/traces", json={
        "agent_id": "single_test",
        "prompt_received": "Find me",
        "status": "completed"
    })
    trace_id = ingest_resp.json()["trace_id"]
    
    response = client.get(f"/traces/{trace_id}")
    assert response.status_code == 200
    data = response.json()
    assert data["trace_id"] == trace_id
    assert data["prompt_received"] == "Find me"

def test_health_check():
    """Test engine health check endpoint."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "running"
    assert "version" in data
