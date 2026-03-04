# AegisTrace SDK

**Local AI Agent Observability & Audit SDK**

> Zero cloud. Zero telemetry. Your data never leaves your machine.

## Install

```bash
pip install aegistrace
```

## Quick Start

```python
from aegistrace import tracer

@tracer.watch(agent_id="my_agent", compliance_level="high")
def run_my_agent(task):
    # your existing agent code — nothing changes
    return result
```

That's it. Every execution is now captured as a structured, tamper-proof trace.
