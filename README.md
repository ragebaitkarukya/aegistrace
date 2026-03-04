# AegisTrace

**Local AI Agent Observability & Audit SDK**

> Zero cloud. Zero telemetry. Your data never leaves your machine.

AegisTrace is a developer tool that sits invisibly inside your AI agent system and records everything — every decision, every action, every output — in real time. When an AI agent does something wrong, breaks something, or behaves unexpectedly, AegisTrace gives you a complete, timestamped, structured replay of exactly what happened and why.

## Quick Start

```bash
pip install aegistrace
```

```python
from aegistrace import tracer

@tracer.watch(agent_id="my_agent", compliance_level="high")
def run_my_agent(task):
    # your existing agent code here
    # nothing else changes
    pass
```

## Features

- 🔒 **Local-first** — all data stays on your machine
- 🧠 **Cognitive tracing** — captures WHY agents make decisions
- ⚡ **Real-time anomaly detection** — catches bad behavior instantly
- 🛑 **Agent kill switch** — stops dangerous agents automatically
- 📊 **Visual dashboard** — monitor everything in real time
- 📋 **Compliance reports** — SOC2/GDPR ready PDF generation

## Architecture

```
SDK (Python) → Engine (FastAPI) → Dashboard (React)
                    ↕
            Anomaly Detection AI
```

## License

SDK: MIT License (open source)
Engine + Dashboard: Proprietary
