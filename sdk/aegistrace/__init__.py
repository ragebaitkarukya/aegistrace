"""
AegisTrace — Local AI Agent Observability SDK
Zero cloud. Zero telemetry. Complete audit trail.
"""

from .tracer import AegisTracer, tracer
from .schema import TraceLog, ActionLog
from .collectors import FileSystemCollector, NetworkCollector

__version__ = "0.1.0"
__all__ = [
    "tracer",
    "AegisTracer",
    "TraceLog",
    "ActionLog",
    "FileSystemCollector",
    "NetworkCollector",
]
