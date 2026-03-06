<div align="center">

# 🛡️ AegisTrace

### Local AI Agent Observability & Audit SDK

**Know exactly what your AI agent did. And why.**

[![PyPI version](https://img.shields.io/badge/pypi-v0.1.0-blue)](https://pypi.org/project/aegistrace/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)

[Website](https://aegistrace.dev) · [Docs](https://aegistrace.dev/docs) · [GitHub](https://github.com/sad-bilota/aegistrace)

---

</div>

## What is AegisTrace?

AegisTrace is a **local-first, privacy-preserving flight data recorder** for AI agents. It captures every decision your agent makes — every prompt, tool call, and reasoning step — and stores it locally with cryptographic integrity. Zero cloud. Zero telemetry. Your data never leaves your machine.

## Why You Need It

- 🔍 **AI agents are black boxes** — you can't see what they're doing or why
- 📋 **No audit trail** — when things go wrong, you have no proof of what happened
- ⚖️ **Compliance gaps** — insurers and regulators want evidence of AI governance

## Quick Start

```bash
pip install aegistrace
```

```python
from aegistrace import tracer

@tracer.watch(agent_id="my_agent")
def run(task: str):
    # Your existing agent code — nothing changes
    return result
```

**That's it.** Two lines of code. Every run is now traced, scored for anomalies, and stored locally.

## Features

| Feature | Description |
|---|---|
| 🧠 **Full Cognitive Trace** | Captures prompts, reasoning chains, model used, outputs |
| 🛡️ **ML Anomaly Detection** | DistilBERT classifier detects prompt injection, data exfiltration |
| ⚡ **Instant Kill Switch** | Stop a rogue agent mid-execution with one API call |
| 📄 **Compliance Reports** | Auto-generate SOC2 & GDPR audit reports as signed PDFs |
| 🔒 **100% Local & Private** | Zero telemetry, zero cloud — runs entirely on your machine |
| 🔗 **Framework Agnostic** | LangChain, AutoGen, CrewAI — any Python agent with 2 lines |
| 📊 **Real-Time Dashboard** | Live WebSocket feed with anomaly highlighting |
| 🌐 **REST & WebSocket API** | Query traces, set thresholds, manage agents programmatically |

## How It Works

```
Your Agent  →  AegisTrace SDK  →  Local Engine  →  Dashboard
    │              │                   │                │
    │         @tracer.watch()     Anomaly scoring   Real-time
    │         captures trace      + storage         visualization
    └──────────────────────────────────────────────────┘
```

1. **Install** — `pip install aegistrace`
2. **Wrap** — Add `@tracer.watch()` decorator to your agent
3. **Monitor** — Open the dashboard and see everything in real time

## Framework Support

```python
# LangChain
from aegistrace.interceptors import AegisLangChainCallback
chain.invoke(input, config={"callbacks": [AegisLangChainCallback()]})

# Any Python agent
@tracer.watch(agent_id="my_agent")
def agent(task):
    ...
```

| Framework | Status |
|---|---|
| LangChain | ✅ Supported |
| AutoGen | 🔜 Coming soon |
| CrewAI | 🔜 Coming soon |
| Custom Python | ✅ Supported |

## Architecture

```
aegistrace/
├── sdk/           ← Python package (pip install aegistrace)
│   ├── tracer.py       - @tracer.watch() decorator
│   ├── schema.py       - TraceLog data model
│   └── interceptors.py - LangChain callback handler
├── engine/        ← FastAPI backend (local server)
│   ├── api/            - REST + WebSocket endpoints
│   ├── services/       - Anomaly detection, kill switch, reports
│   └── db/             - SQLAlchemy + SQLite storage
├── dashboard/     ← React + Vite frontend
│   └── views/          - Live feed, trace detail, alerts, reports
└── website/       ← Next.js marketing site
```

## Privacy Promise

> **Zero telemetry. Zero cloud. Your data never leaves your machine.**
>
> AegisTrace runs 100% locally. No data is sent to any external server.
> No analytics. No tracking. No phone-home. Period.
>
> Perfect for regulated industries: healthcare, finance, legal, government.

## Running Locally

```bash
# Clone the repo
git clone https://github.com/sad-bilota/aegistrace.git
cd aegistrace

# Start the engine
cd engine && source .venv/bin/activate
uvicorn app.main:app --reload --port 8000

# Start the dashboard (separate terminal)
cd dashboard && npm run dev

# Open http://localhost:3001
```

## Pricing

| | Free | Pro ($49/mo) | Business ($299/mo) |
|---|---|---|---|
| Traces | 1,000/mo | Unlimited | Unlimited |
| History | 7 days | 90 days | 365 days |
| Anomaly Detection | Basic | Full ML | Full ML |
| Kill Switch | ❌ | ✅ | ✅ |
| Compliance Reports | ❌ | ✅ | ✅ |
| Agents | 1 | 10 | Unlimited |
| Support | Community | Email + Slack | Dedicated |

## Contributing

We welcome contributions! Please open an issue or submit a PR.

## License

MIT License — see [LICENSE](LICENSE) for details.

The SDK is MIT-licensed and always will be. Use it freely.

---

<div align="center">

**Built for AI engineers who care about control.**

[Get Started Free](https://aegistrace.dev) · [GitHub](https://github.com/sad-bilota/aegistrace) · [Join Waitlist](https://aegistrace.dev/waitlist)

</div>
