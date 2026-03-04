"""
System-level operation collectors.
Monitors file system, database, API, and network operations
performed by the agent during execution.
"""

import os
import time
from datetime import datetime
from typing import Optional, Dict, Any, Callable
from functools import wraps

from .schema import TraceLog, ActionLog


# ═══════════════════════════════════════════════════════════════════
#  File System Collector
# ═══════════════════════════════════════════════════════════════════


class FileSystemCollector:
    """
    Monitors file system operations by patching builtins.open.

    Usage:
        collector = FileSystemCollector(trace)
        collector.enable()
        # ... agent runs ...
        collector.disable()
    """

    def __init__(self, trace: TraceLog):
        self.trace = trace
        self._original_open = None
        self._enabled = False

    def enable(self):
        """Start monitoring file operations."""
        import builtins

        self._original_open = builtins.open
        self._enabled = True

        collector = self  # capture for closure

        class _TrackedFile:
            """Wraps a file object to track read/write operations."""

            def __init__(self, file_obj, path: str, mode: str):
                self._file = file_obj
                self._path = path
                self._mode = mode

            def read(self, *args, **kwargs):
                start = time.time()
                result = self._file.read(*args, **kwargs)
                duration = int((time.time() - start) * 1000)
                collector.trace.actions_taken.append(
                    ActionLog(
                        action_type="file_read",
                        target=self._path,
                        payload={"bytes_read": len(result)},
                        timestamp=datetime.utcnow(),
                        success=True,
                        duration_ms=duration,
                    )
                )
                return result

            def write(self, data, *args, **kwargs):
                start = time.time()
                result = self._file.write(data, *args, **kwargs)
                duration = int((time.time() - start) * 1000)
                collector.trace.actions_taken.append(
                    ActionLog(
                        action_type="file_write",
                        target=self._path,
                        payload={"bytes_written": len(data) if data else 0},
                        timestamp=datetime.utcnow(),
                        success=True,
                        duration_ms=duration,
                    )
                )
                return result

            def __enter__(self):
                return self

            def __exit__(self, *args):
                self._file.__exit__(*args)

            def __getattr__(self, name):
                return getattr(self._file, name)

            def __iter__(self):
                return iter(self._file)

        def _traced_open(path, mode="r", *args, **kwargs):
            file_obj = collector._original_open(path, mode, *args, **kwargs)
            if isinstance(path, (str, os.PathLike)):
                return _TrackedFile(file_obj, str(path), mode)
            return file_obj

        builtins.open = _traced_open

    def disable(self):
        """Stop monitoring and restore original open."""
        import builtins

        if self._original_open is not None:
            builtins.open = self._original_open
            self._original_open = None
        self._enabled = False


# ═══════════════════════════════════════════════════════════════════
#  Network Request Collector
# ═══════════════════════════════════════════════════════════════════


class NetworkCollector:
    """
    Monitors outgoing HTTP requests by patching httpx and urllib.

    Records every external network call the agent tries to make.
    """

    def __init__(self, trace: TraceLog):
        self.trace = trace

    def wrap_httpx_client(self, client):
        """
        Wrap an httpx client to record all requests.

        Usage:
            collector = NetworkCollector(trace)
            client = collector.wrap_httpx_client(httpx.Client())
        """
        trace = self.trace
        original_send = client.send

        @wraps(original_send)
        def _traced_send(request, *args, **kwargs):
            start = time.time()
            try:
                response = original_send(request, *args, **kwargs)
                duration = int((time.time() - start) * 1000)
                trace.actions_taken.append(
                    ActionLog(
                        action_type="network_request",
                        target=str(request.url),
                        payload={
                            "method": request.method,
                            "status_code": response.status_code,
                        },
                        timestamp=datetime.utcnow(),
                        success=response.is_success,
                        duration_ms=duration,
                    )
                )
                return response
            except Exception as e:
                duration = int((time.time() - start) * 1000)
                trace.actions_taken.append(
                    ActionLog(
                        action_type="network_request",
                        target=str(request.url),
                        payload={
                            "method": request.method,
                            "error": str(e),
                        },
                        timestamp=datetime.utcnow(),
                        success=False,
                        duration_ms=duration,
                    )
                )
                raise

        client.send = _traced_send
        return client
