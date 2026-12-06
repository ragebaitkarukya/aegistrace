"""
Async transport layer for sending traces to the AegisTrace engine.
Uses httpx for both sync and async HTTP.
Silent failure — NEVER lets AegisTrace crash the user's agent.
"""

import httpx
from typing import Optional
from .schema import TraceLog


class TraceTransport:
    """
    Handles HTTP communication between SDK and Engine.
    All methods silently fail — the SDK must never crash the user's agent.
    """

    def __init__(self, engine_url: str = "http://localhost:8000"):
        self.engine_url = engine_url

    def send_sync(self, trace: TraceLog) -> Optional[dict]:
        """
        Send trace via synchronous HTTP POST.
        Returns engine response (may contain kill signal).
        """
        try:
            response = httpx.post(
                f"{self.engine_url}/traces",
                json=trace.model_dump(mode="json"),
                timeout=5.0,
            )
            if response.status_code == 200:
                return response.json()
        except Exception:
            # Engine down, network error, whatever — just continue
            pass
        return None

    def is_killed(self, agent_id: str) -> bool:
        """
        Ask the engine whether this agent is on the kill list.
        Fails open: if the engine can't be reached, the agent is allowed to run.
        """
        try:
            response = httpx.get(f"{self.engine_url}/killed", timeout=1.0)
            if response.status_code == 200:
                killed = response.json().get("killed_agents", [])
                return any(info and info.get("agent_id") == agent_id for info in killed)
        except Exception:
            pass
        return False

    async def is_killed_async(self, agent_id: str) -> bool:
        """Async version of is_killed(); fails open the same way."""
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(f"{self.engine_url}/killed", timeout=1.0)
                if response.status_code == 200:
                    killed = response.json().get("killed_agents", [])
                    return any(info and info.get("agent_id") == agent_id for info in killed)
        except Exception:
            pass
        return False

    async def send_async(self, trace: TraceLog) -> Optional[dict]:
        """
        Send trace via async HTTP POST.
        Used by the async @tracer.awatch() decorator.
        """
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"{self.engine_url}/traces",
                    json=trace.model_dump(mode="json"),
                    timeout=5.0,
                )
                if response.status_code == 200:
                    return response.json()
        except Exception:
            pass
        return None
