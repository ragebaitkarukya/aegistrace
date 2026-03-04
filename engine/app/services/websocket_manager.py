"""
WebSocket connection manager for real-time dashboard updates.
"""

import json
from typing import List, Any
from fastapi import WebSocket


class ConnectionManager:
    """
    Manages active WebSocket connections.
    Broadcasts trace events to all connected dashboards.
    """

    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        """Accept and store a new WebSocket connection."""
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        """Remove a disconnected WebSocket."""
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, event: str, data: dict):
        """
        Send an event to all connected clients.

        Args:
            event: Event type (e.g., "trace_received", "alert_triggered")
            data:  Event payload dict
        """
        message = json.dumps({"event": event, "data": data})
        disconnected = []
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except Exception:
                disconnected.append(connection)

        # Clean up dead connections
        for conn in disconnected:
            self.disconnect(conn)


# Global manager instance
manager = ConnectionManager()
