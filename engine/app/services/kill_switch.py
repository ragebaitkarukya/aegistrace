"""
Agent kill switch service.
Manages active kill signals and termination state.
"""

from datetime import datetime
from typing import Dict, Set


class KillSwitchService:
    """
    Manages agent kill signals.

    When an agent is killed (either automatically by anomaly detection
    or manually by an operator), this service tracks the kill state
    so subsequent trace submissions from the same agent are also rejected.
    """

    def __init__(self):
        # Set of agent_ids that are currently killed
        self._killed_agents: Set[str] = set()
        # Kill reasons per agent
        self._kill_reasons: Dict[str, str] = {}
        # Kill timestamps
        self._kill_times: Dict[str, datetime] = {}

    def kill(self, agent_id: str, reason: str) -> dict:
        """
        Mark an agent as killed.

        Returns kill confirmation dict.
        """
        self._killed_agents.add(agent_id)
        self._kill_reasons[agent_id] = reason
        self._kill_times[agent_id] = datetime.utcnow()

        return {
            "killed": True,
            "agent_id": agent_id,
            "reason": reason,
            "timestamp": self._kill_times[agent_id].isoformat(),
        }

    def is_killed(self, agent_id: str) -> bool:
        """Check if an agent is currently in killed state."""
        return agent_id in self._killed_agents

    def revive(self, agent_id: str) -> bool:
        """
        Remove an agent from the killed state.
        Returns True if the agent was previously killed.
        """
        if agent_id in self._killed_agents:
            self._killed_agents.discard(agent_id)
            self._kill_reasons.pop(agent_id, None)
            self._kill_times.pop(agent_id, None)
            return True
        return False

    def get_kill_info(self, agent_id: str) -> dict | None:
        """Get kill info for a specific agent, or None if not killed."""
        if agent_id not in self._killed_agents:
            return None
        return {
            "agent_id": agent_id,
            "reason": self._kill_reasons.get(agent_id, "unknown"),
            "killed_at": self._kill_times.get(
                agent_id, datetime.utcnow()
            ).isoformat(),
        }

    @property
    def killed_agents(self) -> list:
        """List all currently killed agent IDs."""
        return list(self._killed_agents)


# Global instance
kill_switch = KillSwitchService()
