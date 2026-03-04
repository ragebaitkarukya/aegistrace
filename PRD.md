# AegisTrace — Product Requirements Document (PRD)
**Version:** 1.0  
**Date:** March 2026  
**Author:** Solo Founder  
**Status:** Active Development

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Solution Overview](#3-solution-overview)
4. [Target Users](#4-target-users)
5. [Product Goals & Success Metrics](#5-product-goals--success-metrics)
6. [System Architecture](#6-system-architecture)
7. [Core Components](#7-core-components)
8. [Feature Requirements](#8-feature-requirements)
9. [Non-Functional Requirements](#9-non-functional-requirements)
10. [Data Model](#10-data-model)
11. [API Specification](#11-api-specification)
12. [User Flows](#12-user-flows)
13. [Marketing Website Requirements](#13-marketing-website-requirements)
14. [Monetization & Pricing](#14-monetization--pricing)
15. [Milestones & Roadmap](#15-milestones--roadmap)
16. [Risks & Mitigations](#16-risks--mitigations)
17. [Out of Scope (V1)](#17-out-of-scope-v1)

---

## 1. Executive Summary

AegisTrace is a **local-first, privacy-preserving observability and audit SDK** for autonomous AI agent systems. It runs entirely on the developer's own hardware — no cloud, no third-party data routing, no inference costs.

When an AI agent takes a damaging action (deletes a database, misprice a product, leaks sensitive data, sends wrong emails), companies today have zero forensic capability. They cannot reconstruct what happened, cannot prove it to an insurance company, and cannot stop it from happening again.

AegisTrace solves this by acting as a **flight data recorder** embedded inside the agent system. It captures three layers of every agent execution — what it did (operational), why it decided to do it (cognitive), and what the environment looked like (contextual) — stores them locally in a tamper-proof audit database, and runs real-time anomaly detection to kill dangerous agents before damage occurs.

**The core product is:**
- A Python SDK (open source, free) — installs in 2 lines of code
- A local engine (paid) — receives, stores, and analyzes traces
- A dashboard (paid) — visual timeline, alerts, compliance reports
- An anomaly detection model (embedded in engine) — trained locally on RTX 5060 Ti

**Primary moat:** Big tech cannot build this without cannibalizing their own cloud revenue. AegisTrace's value proposition IS the absence of cloud dependency.

---

## 2. Problem Statement

### 2.1 The Core Problem

Autonomous AI agents are being deployed into production systems that touch real money, real data, and real users. When these agents make mistakes — and they will — there is currently no forensic capability to answer:

- What exactly did the agent do?
- Why did it make that decision?
- What data was it looking at?
- At what point did it go wrong?
- Can we prove this to a regulator or insurer?

### 2.2 Why This Is Happening Now

The AI agent ecosystem (LangChain, AutoGen, CrewAI, custom agents) has matured rapidly in 2025–2026. Companies are moving agents from experimental sandboxes into production workflows. This means agents are now:

- Reading and writing production databases
- Sending real emails and communications
- Executing financial transactions
- Making autonomous decisions in customer-facing systems

### 2.3 The Financial Reality

- Cyber liability insurance policies **explicitly exclude** non-deterministic AI agent errors
- Enterprise software contracts have no established clause for autonomous AI mistakes
- GDPR, SOC2, and HIPAA compliance frameworks have no established standard for AI agent audit trails — but regulators are actively creating them
- When an AI agent causes a data breach or financial error, the company is **100% liable with zero forensic evidence**

### 2.4 What Exists Today and Why It Fails

| Existing Tool | Why It Fails |
|---|---|
| Datadog / Splunk | Monitors traditional software, not LLM reasoning chains |
| LangSmith | Cloud-based — routes all agent data through LangChain servers |
| Weights & Biases | Experiment tracking only, not production agent monitoring |
| CloudWatch / Grafana | Infrastructure metrics, blind to agent cognitive state |
| Manual logging | Incomplete, inconsistent, no anomaly detection |

**None of these tools capture WHY an agent made a decision. None run locally. None provide insurance-ready compliance reports.**

---

## 3. Solution Overview

### 3.1 What AegisTrace Does

AegisTrace wraps around any existing AI agent system and automatically captures a structured, three-layer trace of every single execution:

```
LAYER 1 — COGNITIVE (Why)
├── Exact prompt received
├── Reasoning chain generated
├── Model used
├── Confidence indicators
└── Decision branches considered

LAYER 2 — OPERATIONAL (What)
├── Every file touched (read/write/delete)
├── Every database query executed
├── Every API call made
├── Every external network request
└── Every tool invoked

LAYER 3 — CONTEXTUAL (Environment)
├── System state before execution
├── System state after execution
├── Input data cryptographic hash
├── Output data cryptographic hash
├── Execution timestamp and duration
└── Agent identity and session ID
```

### 3.2 How It Works In One Paragraph

The developer installs the AegisTrace Python SDK (`pip install aegistrace`) and adds a single decorator to their agent function. From that moment, every time the agent runs, AegisTrace silently intercepts all operations, packages them into a structured trace object, and sends it to the local AegisTrace engine running on the same machine. The engine stores the trace in a local database, passes it through an anomaly detection model, and if the anomaly score exceeds a threshold, sends a kill signal back to the SDK which immediately terminates the agent. Everything is visible in real time on the local dashboard. Nothing ever leaves the developer's machine.

### 3.3 The Three Products

**Product 1 — AegisTrace SDK (Open Source, Free)**
- Python package on PyPI
- Works with LangChain, AutoGen, CrewAI, and custom agents
- 2-line integration
- MIT licensed to maximize adoption

**Product 2 — AegisTrace Engine (Paid)**
- Local FastAPI server
- Receives, stores, and indexes all trace data
- Runs anomaly detection model
- Issues kill signals to SDK
- SQLite (dev) → PostgreSQL (production)

**Product 3 — AegisTrace Dashboard (Paid, bundled with Engine)**
- React web application
- Live feed of all agent activity
- Per-agent trace timeline viewer
- Anomaly alert panel
- One-click compliance PDF report generator
- Manual agent kill switch

---

## 4. Target Users

### 4.1 Primary Users (Pay Immediately)

**AI Development Agencies**
- Build custom AI agent systems for enterprise clients
- Clients demand proof that agents behaved correctly
- One failed deployment = lost contract
- Willingness to pay: $200–500/month per client project
- Where to find them: Twitter/X AI dev community, Upwork, LinkedIn

**Fintech Startups with AI Agents**
- Agents touching financial calculations, transactions, or customer data
- One AI error = regulatory investigation
- Already paying for compliance tooling
- Willingness to pay: $500–2,000/month
- Where to find them: YC batches, fintech Slack communities, LinkedIn

**Enterprise CISOs / Risk Officers**
- Responsible for AI governance across the organization
- Need audit trails for board reporting and insurance
- Willingness to pay: $2,000–10,000/month
- Where to find them: Enterprise sales, security conferences, LinkedIn outreach

### 4.2 Secondary Users (Adopt Free, Upgrade Later)

**Solo Vibe Coders and Indie Hackers**
- Building AI-powered products
- Use free tier for debugging
- Upgrade when they get enterprise clients
- How to reach: Hacker News, Reddit, GitHub

**Robotics and Automation Engineers**
- Agents controlling physical systems
- Need deterministic audit trails for safety
- High willingness to pay
- How to reach: ROS communities, robotics Discord servers

### 4.3 Strategic Partners (Not Users — Revenue Multipliers)

**Cyber Liability Insurance Companies**
- Currently cannot underwrite AI agent risk
- AegisTrace provides the audit data they need to price policies
- Partnership model: AegisTrace becomes a compliance requirement for coverage
- This is the $100M+ revenue path

**AI Agent Framework Maintainers (LangChain, AutoGen)**
- Official integration in their documentation = massive distribution
- Pursue these partnerships in Month 3+

---

## 5. Product Goals & Success Metrics

### 5.1 Phase 1 Goals (Month 1–3)

| Goal | Metric | Target |
|---|---|---|
| Developer adoption | GitHub stars | 500+ |
| SDK installs | PyPI downloads/month | 1,000+ |
| Waitlist | Emails collected | 300+ |
| Beta users | Active installations | 50+ |
| Revenue | MRR | $0 → $1,000 |

### 5.2 Phase 2 Goals (Month 4–6)

| Goal | Metric | Target |
|---|---|---|
| Paying users | Pro tier subscribers | 50+ |
| Enterprise pipeline | Qualified leads | 10+ |
| Community | Discord members | 200+ |
| Press | Tech mentions | 3+ |
| Revenue | MRR | $5,000 → $10,000 |

### 5.3 Phase 3 Goals (Month 7–12)

| Goal | Metric | Target |
|---|---|---|
| Enterprise clients | Signed contracts | 5–10 |
| Insurance partnership | LOI signed | 1 |
| Team expansion | First hire | 1 engineer |
| Revenue | MRR | $20,000 → $50,000 |
| ARR trajectory | Annualized | $500,000+ |

### 5.4 North Star Metric

**Weekly Active Agents Monitored** — the number of distinct agent sessions captured by AegisTrace installations across all users per week. This metric directly correlates with value delivered and is the foundation for usage-based pricing at scale.

---

## 6. System Architecture

### 6.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     USER'S ENVIRONMENT                          │
│                                                                 │
│   ┌──────────────────────────────────────────────────────┐     │
│   │              USER'S AI AGENT SYSTEM                  │     │
│   │   (LangChain / AutoGen / CrewAI / Custom)            │     │
│   │                                                      │     │
│   │   ┌──────────────────────────────────────────┐      │     │
│   │   │         AEGISTRACE SDK (Python)           │      │     │
│   │   │   • Wraps agent function calls            │      │     │
│   │   │   • Intercepts prompts + responses        │      │     │
│   │   │   • Monitors file/DB/API operations       │      │     │
│   │   │   • Receives kill signals from engine     │      │     │
│   │   └───────────────────┬──────────────────────┘      │     │
│   └───────────────────────│──────────────────────────────┘     │
│                           │ HTTP (localhost)                    │
│   ┌───────────────────────▼──────────────────────────────┐     │
│   │              AEGISTRACE ENGINE                        │     │
│   │                                                      │     │
│   │  ┌─────────────┐   ┌──────────────┐  ┌──────────┐  │     │
│   │  │ Ingestion   │   │   Anomaly    │  │  Kill    │  │     │
│   │  │ API         │──▶│   Detection  │──▶│  Switch  │  │     │
│   │  │ (FastAPI)   │   │   Model      │  │  Engine  │  │     │
│   │  └──────┬──────┘   └──────────────┘  └──────────┘  │     │
│   │         │                                            │     │
│   │  ┌──────▼──────────────────────────────────────┐   │     │
│   │  │            LOCAL DATABASE                    │   │     │
│   │  │         (SQLite → PostgreSQL)                │   │     │
│   │  └─────────────────────────────────────────────┘   │     │
│   └──────────────────────────────────────────────────────┘     │
│                           │ WebSocket                           │
│   ┌───────────────────────▼──────────────────────────────┐     │
│   │              AEGISTRACE DASHBOARD                     │     │
│   │                  (React App)                         │     │
│   │  Live Feed | Timeline | Alerts | Reports | Kill Btn  │     │
│   └──────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

### 6.2 Data Flow

```
Step 1:  Agent function called by user's application
Step 2:  SDK @tracer.watch() decorator intercepts the call
Step 3:  SDK records start time, prompt, session metadata
Step 4:  Original agent function executes normally
Step 5:  SDK intercepts all sub-operations during execution
         (file reads, DB queries, API calls, LLM calls)
Step 6:  Agent function completes (or errors)
Step 7:  SDK packages everything into TraceLog object
Step 8:  SDK sends TraceLog to Engine via async HTTP POST
Step 9:  Engine validates and stores trace in database
Step 10: Engine passes trace to anomaly detection model
Step 11: Model returns anomaly score (0.0 – 1.0)
Step 12: Engine updates trace record with anomaly score
Step 13: If score > 0.8 → Engine sends kill signal to SDK
Step 14: SDK terminates agent if kill signal received
Step 15: Dashboard WebSocket receives real-time update
Step 16: Dashboard displays trace in live feed
```

### 6.3 Hardware Allocation

| Component | Runs On | Why |
|---|---|---|
| SDK | User's machine | Embedded in their code |
| Engine API | MacBook M4 Air | Fast, low-latency REST server |
| Database | MacBook M4 Air | Local persistence |
| Dashboard | MacBook M4 Air | React dev server |
| Anomaly Model Training | RTX 5060 Ti PC | Needs GPU for fine-tuning |
| Anomaly Model Inference | MacBook M4 Air (MLX) | Fast inference on Apple Silicon |
| Website | Vercel (deployed) | Free hosting, global CDN |

---

## 7. Core Components

### 7.1 Component 1 — The SDK

**Purpose:** The entry point for all users. Must be dead simple to install and integrate.

**Requirements:**
- Single pip install: `pip install aegistrace`
- Single decorator: `@tracer.watch(agent_id="name")`
- Zero breaking changes to existing agent code
- Async support for async agents
- Must never crash the user's agent, even if engine is down
- Must never add more than 50ms latency to agent execution
- Must work with Python 3.10+

**Supported Frameworks (V1):**
- LangChain (callback handler integration)
- AutoGen (middleware integration)
- Any plain Python function (decorator wrapping)

**Supported Frameworks (V2, post-launch):**
- CrewAI
- LlamaIndex
- Haystack
- Custom agent frameworks

**SDK File Structure:**
```
sdk/
├── aegistrace/
│   ├── __init__.py          ← Exports tracer, TraceLog
│   ├── tracer.py            ← Core @tracer.watch decorator
│   ├── schema.py            ← TraceLog, ActionLog Pydantic models
│   ├── interceptors.py      ← LangChain, AutoGen callback handlers
│   ├── collectors.py        ← File system, DB, API operation monitors
│   └── transport.py         ← Sends traces to engine (async)
├── tests/
│   ├── test_schema.py
│   ├── test_tracer.py
│   ├── test_interceptors.py
│   └── test_integration.py
├── pyproject.toml
└── README.md
```

### 7.2 Component 2 — The Engine

**Purpose:** The local server that receives, stores, analyzes, and acts on trace data.

**Requirements:**
- Starts with a single command: `aegistrace start`
- Runs on localhost:8000 by default
- Stores all traces in local database
- Processes traces through anomaly model in real-time
- Issues kill signals back to SDK when needed
- Exposes REST API for dashboard
- Exposes WebSocket for real-time dashboard updates
- Must handle 100+ traces per second without dropping data
- Must survive system restarts (persistent storage)

**Engine File Structure:**
```
engine/
├── app/
│   ├── main.py                  ← FastAPI app entry point
│   ├── config.py                ← Environment config
│   ├── api/
│   │   ├── traces.py            ← Trace CRUD endpoints
│   │   ├── agents.py            ← Agent summary endpoints
│   │   ├── alerts.py            ← Anomaly alert endpoints
│   │   ├── reports.py           ← Compliance report generation
│   │   └── websocket.py         ← Real-time WebSocket handler
│   ├── models/
│   │   ├── trace.py             ← SQLAlchemy trace model
│   │   ├── agent.py             ← SQLAlchemy agent model
│   │   └── alert.py             ← SQLAlchemy alert model
│   ├── services/
│   │   ├── anomaly.py           ← Anomaly detection service
│   │   ├── kill_switch.py       ← Agent termination service
│   │   └── report.py           ← PDF report generation service
│   └── db/
│       ├── database.py          ← SQLAlchemy setup
│       └── migrations/          ← Alembic migrations
├── requirements.txt
└── Dockerfile
```

### 7.3 Component 3 — The Anomaly Detection Model

**Purpose:** Real-time classifier that scores every agent trace for suspicious behavior.

**Requirements:**
- Returns anomaly score between 0.0 and 1.0
- Must return score within 100ms of receiving trace
- Must run entirely locally (no cloud inference)
- Must be embedded/bundled with the engine (no separate install)
- Must be retrained periodically as new threat patterns emerge

**Training Data Categories:**

Normal Behavior Patterns:
- Standard CRUD operations within expected scope
- Predictable execution time ranges
- Consistent resource access patterns
- Output size proportional to input size

Malicious/Anomalous Behavior Patterns:
- Prompt injection attempts (adversarial instructions in input)
- Data exfiltration (large unexpected reads + external network calls)
- Permission escalation (accessing files/tables outside defined scope)
- Infinite loops (repeated identical actions with no progress)
- Shell command injection attempts
- Credential harvesting (accessing secrets/config files unexpectedly)
- Context poisoning (contradictory decision chains)

**Model Architecture:**
- Base: Fine-tuned DistilBERT or small Llama variant
- Task: Binary/multi-class classification on structured trace features
- Features: Execution time, action count, file scope violations, network calls, output/input ratio, reasoning chain consistency
- Training framework: PyTorch + HuggingFace + Unsloth (LoRA fine-tuning)
- Inference: ONNX export for fast CPU inference on Mac

### 7.4 Component 4 — The Dashboard

**Purpose:** Visual control center for monitoring all agents in real time.

**Requirements:**
- Opens in browser at localhost:3001
- Real-time updates via WebSocket (no page refresh needed)
- Works on MacBook display (1440px minimum)
- Must load initial data within 2 seconds

**Dashboard Views:**

**View 1 — Live Feed (Home)**
- Scrolling real-time list of all agent executions
- Color-coded by anomaly score (green/yellow/orange/red)
- Shows: agent ID, task summary, anomaly score, status, timestamp
- Click any row to open trace detail

**View 2 — Trace Detail**
- Full timeline of a single agent execution
- Step-by-step cognitive reasoning chain
- All operational actions in sequence
- Input/output data hashes
- Anomaly score breakdown
- "Replay" button to step through execution

**View 3 — Agent Overview**
- Per-agent statistics: total runs, error rate, average anomaly score, average execution time
- Trend graph of anomaly scores over time
- List of all flagged executions

**View 4 — Alerts Panel**
- All anomalies above 0.6 threshold
- Each alert shows: agent, score, what triggered it, timestamp
- Mark as reviewed / false positive
- Configure alert thresholds per agent

**View 5 — Compliance Report Generator**
- Select date range
- Select agents to include
- Choose compliance framework (SOC2, GDPR, Custom)
- One-click PDF generation
- Report includes: executive summary, all agent activity, anomalies detected, actions taken, cryptographic integrity proof

**View 6 — Settings**
- Configure engine URL
- Set anomaly thresholds per agent
- Configure alert notifications (email, Slack webhook)
- Manage agent kill switch permissions
- Export/import configuration

### 7.5 Component 5 — Marketing Website

**Purpose:** Collect waitlist signups, establish credibility, drive GitHub stars and PyPI installs.

**Requirements:**
- Built with Next.js 14 + Tailwind CSS
- Deployed on Vercel (free tier)
- Page load under 2 seconds
- Mobile responsive
- SEO optimized for target keywords

**Target Keywords:**
- "AI agent monitoring"
- "LLM observability local"
- "AI agent audit trail"
- "LangChain monitoring"
- "AI agent compliance"

---

## 8. Feature Requirements

### 8.1 Must Have (V1 — Launch)

| Feature | Priority | Component |
|---|---|---|
| @tracer.watch() decorator | P0 | SDK |
| LangChain callback integration | P0 | SDK |
| Trace ingestion API | P0 | Engine |
| Local database storage | P0 | Engine |
| Basic anomaly scoring | P0 | Engine |
| Live feed dashboard view | P0 | Dashboard |
| Trace detail viewer | P0 | Dashboard |
| Agent kill switch | P0 | Engine + SDK |
| Cryptographic trace hashing | P0 | SDK + Engine |
| Marketing website + waitlist | P0 | Website |
| PyPI package publication | P0 | SDK |

### 8.2 Should Have (V1.5 — Month 2)

| Feature | Priority | Component |
|---|---|---|
| AutoGen integration | P1 | SDK |
| WebSocket real-time updates | P1 | Engine + Dashboard |
| Compliance PDF report | P1 | Engine + Dashboard |
| Agent overview statistics | P1 | Dashboard |
| Alert configuration | P1 | Dashboard |
| Email notifications on anomaly | P1 | Engine |
| Docker containerization | P1 | Engine |
| CrewAI integration | P1 | SDK |

### 8.3 Nice to Have (V2 — Month 4+)

| Feature | Priority | Component |
|---|---|---|
| Stripe payment integration | P2 | Website + Engine |
| Multi-machine support | P2 | Engine |
| Custom anomaly model training UI | P2 | Dashboard |
| Slack webhook alerts | P2 | Engine |
| Team access controls | P2 | Engine + Dashboard |
| Insurance-ready report templates | P2 | Engine |
| Agent behavior benchmarking | P2 | Dashboard |
| REST API for external integrations | P2 | Engine |

---

## 9. Non-Functional Requirements

### 9.1 Performance

| Requirement | Target |
|---|---|
| SDK overhead per agent execution | < 50ms |
| Trace ingestion API response time | < 100ms |
| Anomaly score computation time | < 100ms |
| Dashboard initial load time | < 2 seconds |
| Database write throughput | > 100 traces/second |
| WebSocket update latency | < 500ms |

### 9.2 Security

- All trace data stored locally — zero external transmission
- Database file encrypted at rest (SQLCipher option)
- Cryptographic SHA-256 hashing of all trace inputs/outputs
- No telemetry, no analytics, no usage reporting to any external server
- Dashboard requires local authentication (password set on first run)
- All engine API endpoints rate-limited

### 9.3 Privacy

- AegisTrace itself must never log, transmit, or store data externally
- This is a marketing requirement as much as a technical one
- The README and website must explicitly state: "Zero telemetry. Zero cloud. Your data never leaves your machine."
- The codebase must be open source (SDK) so users can verify this claim

### 9.4 Reliability

- SDK must never crash the user's agent under any circumstances
- All SDK-to-engine communication wrapped in try/except with silent failure
- Engine must auto-restart on crash (systemd service or launchd on Mac)
- Database must use write-ahead logging (WAL) to prevent corruption

### 9.5 Compatibility

- Python 3.10, 3.11, 3.12 support
- macOS 13+ support
- Ubuntu 22.04+ support
- Windows 11 support (V2 — not V1 priority)
- Works with any LLM backend (OpenAI, Ollama, Anthropic, local models)

---

## 10. Data Model

### 10.1 TraceRecord (Primary Table)

```
traces
├── id                  INTEGER     Primary key, auto-increment
├── trace_id            VARCHAR     Unique, indexed (e.g. "tr_8f3a91bc")
├── agent_id            VARCHAR     Indexed (e.g. "finance_agent_01")
├── session_id          VARCHAR     Indexed (groups related traces)
├── timestamp           DATETIME    When execution started, indexed
│
├── ── COGNITIVE LAYER ──
├── prompt_received     TEXT        The input/task given to the agent
├── reasoning_chain     TEXT        JSON array of reasoning steps
├── model_used          VARCHAR     Which LLM was called
├── confidence_score    FLOAT       Optional model confidence
│
├── ── OPERATIONAL LAYER ──
├── actions_taken       TEXT        JSON array of ActionLog objects
├── tools_invoked       TEXT        JSON array of tool names
│
├── ── CONTEXTUAL LAYER ──
├── system_state_before TEXT        JSON snapshot of relevant state
├── system_state_after  TEXT        JSON snapshot after execution
├── input_data_hash     VARCHAR     SHA-256 hash of input
├── output_data_hash    VARCHAR     SHA-256 hash of output
├── execution_time_ms   INTEGER     Total execution duration
│
├── ── AEGISTRACE ANALYSIS ──
├── anomaly_score       FLOAT       0.0 (clean) → 1.0 (critical)
├── anomaly_reasons     TEXT        JSON array of triggered rules
├── status              VARCHAR     pending/clean/flagged/killed/error
├── killed_at           DATETIME    If agent was killed, when
├── kill_reason         VARCHAR     Why agent was killed
│
└── final_output        TEXT        Agent's final return value
    error               TEXT        Error message if failed
```

### 10.2 AgentRecord (Agent Registry Table)

```
agents
├── id                  INTEGER     Primary key
├── agent_id            VARCHAR     Unique identifier
├── first_seen          DATETIME    First trace recorded
├── last_seen           DATETIME    Most recent trace
├── total_runs          INTEGER     Total execution count
├── total_errors        INTEGER     Error count
├── total_killed        INTEGER     How many times killed
├── avg_anomaly_score   FLOAT       Rolling average
├── compliance_level    VARCHAR     standard/high/critical
└── metadata            TEXT        JSON — custom tags, notes
```

### 10.3 AlertRecord (Alerts Table)

```
alerts
├── id                  INTEGER     Primary key
├── alert_id            VARCHAR     Unique identifier
├── trace_id            VARCHAR     Foreign key → traces.trace_id
├── agent_id            VARCHAR     Which agent triggered it
├── timestamp           DATETIME    When alert was created
├── severity            VARCHAR     warning/high/critical
├── anomaly_score       FLOAT       Score that triggered alert
├── reasons             TEXT        JSON array of specific triggers
├── status              VARCHAR     new/reviewed/false_positive
└── reviewed_at         DATETIME    When it was reviewed
```

---

## 11. API Specification

### 11.1 Engine REST API (localhost:8000)

**POST /traces**
Receives a trace from the SDK.
```
Request body: TraceLog JSON object
Response: { "received": true, "trace_id": "tr_xxx", "anomaly_score": 0.12, "kill": false }
```

**GET /traces**
Returns all traces with optional filters.
```
Query params: agent_id, status, start_date, end_date, limit, offset
Response: Array of TraceRecord objects
```

**GET /traces/{trace_id}**
Returns a single trace by ID.
```
Response: Full TraceRecord object
```

**GET /agents**
Returns all registered agents.
```
Response: Array of AgentRecord objects
```

**GET /agents/{agent_id}/summary**
Returns statistics for a specific agent.
```
Response: { agent_id, total_runs, error_rate, avg_anomaly_score, avg_execution_ms, last_seen }
```

**GET /agents/{agent_id}/traces**
Returns all traces for a specific agent.
```
Response: Array of TraceRecord objects
```

**GET /alerts**
Returns all anomaly alerts.
```
Query params: status, severity, agent_id, limit
Response: Array of AlertRecord objects
```

**POST /alerts/{alert_id}/review**
Marks an alert as reviewed.
```
Request body: { "status": "reviewed" | "false_positive", "note": "..." }
Response: Updated AlertRecord
```

**POST /kill/{agent_id}**
Manually kills a running agent.
```
Request body: { "reason": "manual kill by operator" }
Response: { "killed": true, "agent_id": "...", "timestamp": "..." }
```

**POST /reports/generate**
Generates a compliance report PDF.
```
Request body: { "agent_ids": [...], "start_date": "...", "end_date": "...", "framework": "soc2" | "gdpr" | "custom" }
Response: { "report_url": "/reports/report_xxx.pdf" }
```

**GET /health**
Engine health check.
```
Response: { "status": "running", "version": "0.1.0", "traces_stored": 1247, "uptime_seconds": 86400 }
```

### 11.2 WebSocket API (localhost:8000/ws)

**Event: trace_received**
Fired every time a new trace is stored.
```json
{
  "event": "trace_received",
  "data": {
    "trace_id": "tr_8f3a91bc",
    "agent_id": "finance_agent_01",
    "anomaly_score": 0.12,
    "status": "clean",
    "timestamp": "2026-03-05T14:32:11Z"
  }
}
```

**Event: alert_triggered**
Fired when anomaly score exceeds threshold.
```json
{
  "event": "alert_triggered",
  "data": {
    "alert_id": "alt_xxx",
    "trace_id": "tr_xxx",
    "agent_id": "code_agent_01",
    "severity": "critical",
    "anomaly_score": 0.94,
    "reasons": ["shell_command_detected", "external_network_call"]
  }
}
```

**Event: agent_killed**
Fired when an agent is terminated.
```json
{
  "event": "agent_killed",
  "data": {
    "agent_id": "code_agent_01",
    "trace_id": "tr_xxx",
    "reason": "anomaly_score_exceeded_threshold",
    "timestamp": "2026-03-05T14:33:18Z"
  }
}
```

---

## 12. User Flows

### 12.1 New Developer — First Integration (Target: Under 5 Minutes)

```
1. Developer finds AegisTrace (GitHub / HN / Reddit)
2. Reads README — sees 2-line integration
3. Runs: pip install aegistrace
4. Adds @tracer.watch() to their agent function
5. Runs: aegistrace start (starts engine in background)
6. Runs their agent normally
7. Opens browser → localhost:3001
8. Sees their first trace appear in live feed
9. Clicks trace → sees full cognitive + operational breakdown
10. "This is exactly what I needed" → shares with team
```

### 12.2 Agent Goes Rogue — Kill Switch Flow

```
1. Agent running normally, traces show green (score < 0.3)
2. Agent receives adversarial input via prompt injection
3. Agent begins accessing config files outside its scope
4. SDK captures the file access → sends trace to engine
5. Engine runs anomaly model → score: 0.91 (CRITICAL)
6. Engine sends kill signal to SDK
7. SDK immediately raises AgentKilledException
8. Agent execution terminates — no damage done
9. Dashboard shows RED alert in live feed
10. Alert panel shows exact reason: "unauthorized file access + external network attempt"
11. Developer reviews trace — sees exact prompt injection attack
12. Developer fixes the vulnerability
13. Marks alert as reviewed
```

### 12.3 Enterprise Compliance Report Flow

```
1. CISO asks for quarterly AI agent audit report
2. Developer opens AegisTrace dashboard
3. Clicks "Reports" → "Generate Compliance Report"
4. Selects: date range (Q1 2026), all agents, SOC2 framework
5. Clicks "Generate"
6. Engine queries all traces for that period
7. Compiles: total runs, error rates, anomaly events, kill events
8. Generates cryptographic integrity proof (hash of all trace IDs)
9. Renders PDF with executive summary + detailed appendix
10. Downloads PDF
11. Hands PDF to auditor or insurance company
12. Done — 10 minutes total vs. weeks of manual work
```

---

## 13. Marketing Website Requirements

### 13.1 Pages Required

| Page | Purpose | Priority |
|---|---|---|
| / (Homepage) | Explain product, build trust, capture interest | P0 |
| /pricing | Show tiers, drive Pro signups | P0 |
| /docs | Quick-start guide, drive SDK installs | P0 |
| /waitlist | Email collection pre-launch | P0 |
| /blog | SEO content, thought leadership | P2 |
| /changelog | Show active development | P2 |

### 13.2 Homepage Sections (In Order)

1. **Navigation** — Logo, Docs, Pricing, GitHub (star count), "Get Early Access" CTA button
2. **Hero** — Headline, subheadline, two CTAs, terminal animation showing SDK integration
3. **Social Proof Bar** — "Used by engineers at [logos]" (add as you get users)
4. **Problem Section** — "What happens when your AI agent goes wrong?" — 3 pain cards
5. **Solution Section** — "AegisTrace captures everything" — 3 capability cards
6. **Code Snippet** — Interactive syntax-highlighted snippet showing 2-line integration
7. **How It Works** — 3-step visual: Install → Wrap → Monitor
8. **Features Grid** — 6 feature cards with icons
9. **Privacy Promise** — "100% local. Zero cloud. Your data never leaves your machine." — prominent section
10. **Pricing Preview** — Free vs Pro vs Enterprise cards
11. **Waitlist CTA** — Email input, "Join X developers on the waitlist"
12. **Footer** — Links, GitHub, Twitter, email

### 13.3 SEO Requirements

- Meta title: "AegisTrace — Local AI Agent Observability & Audit"
- Meta description: "Know exactly what your AI agent did and why. AegisTrace captures every agent decision locally with zero cloud dependency."
- Open Graph image for social sharing
- Sitemap.xml
- robots.txt

---

## 14. Monetization & Pricing

### 14.1 Pricing Tiers

**FREE (Open Source SDK)**
- Unlimited SDK installs
- Up to 1,000 traces stored per month
- 7-day trace history
- Basic anomaly scoring
- Community support (GitHub Issues)
- Target: Individual developers, evaluation

**PRO — $49/month per workspace**
- Unlimited traces stored
- 90-day trace history
- Full anomaly detection + kill switch
- Compliance PDF report generator
- Email alerts on critical anomalies
- Up to 3 agents monitored
- Email support
- Target: Indie hackers, solo AI developers

**BUSINESS — $299/month per workspace**
- Everything in Pro
- Unlimited agents monitored
- 365-day trace history
- Custom anomaly thresholds per agent
- Slack webhook integration
- Multi-user dashboard access (up to 5)
- SOC2 and GDPR report templates
- Priority support (24hr response)
- Target: AI dev agencies, startups

**ENTERPRISE — Custom pricing ($2,000–10,000+/month)**
- Everything in Business
- On-premise deployment package
- Custom compliance framework templates
- Insurance-ready report format
- Dedicated onboarding engineer
- SLA: 4-hour response
- Custom model fine-tuning for their agent patterns
- Quarterly compliance reviews
- Target: Enterprise CISOs, fintech, healthcare AI

### 14.2 Revenue Projections

| Month | Free Users | Pro | Business | Enterprise | MRR |
|---|---|---|---|---|---|
| 1 | 50 | 0 | 0 | 0 | $0 |
| 2 | 150 | 5 | 0 | 0 | $245 |
| 3 | 400 | 20 | 2 | 0 | $1,578 |
| 6 | 1,000 | 80 | 10 | 1 | $8,870 |
| 9 | 2,500 | 150 | 25 | 3 | $20,825 |
| 12 | 5,000 | 300 | 60 | 8 | $49,714 |

### 14.3 Payment Infrastructure

- **Stripe** for Pro and Business subscriptions
- **Stripe Invoicing** for Enterprise annual contracts
- Free tier requires no payment, no credit card
- Upgrade prompts triggered by usage limits (not time limits)

---

## 15. Milestones & Roadmap

### Milestone 1 — Working Prototype (Week 2)
- [ ] SDK captures traces from a LangChain agent
- [ ] Engine receives and stores traces in SQLite
- [ ] Basic anomaly score returned
- [ ] Can query traces via API

### Milestone 2 — First Public Demo (Week 4)
- [ ] Dashboard live feed works in real-time
- [ ] Trace detail view shows full cognitive chain
- [ ] Kill switch tested and working
- [ ] Marketing website deployed on Vercel
- [ ] SDK published on PyPI
- [ ] GitHub repo public

### Milestone 3 — HN Launch (Week 6–7)
- [ ] Hacker News "Show HN" post
- [ ] Reddit posts in relevant communities
- [ ] Twitter/X demo video
- [ ] First 50 GitHub stars
- [ ] First 20 active installations

### Milestone 4 — First Revenue (Month 2–3)
- [ ] Stripe integration live
- [ ] Pro tier available for purchase
- [ ] First 10 paying customers
- [ ] Anomaly model trained on RTX 5060 Ti and shipped
- [ ] AutoGen + CrewAI integrations live

### Milestone 5 — Enterprise Pipeline (Month 4–6)
- [ ] First Business tier customer
- [ ] Compliance PDF report generator complete
- [ ] Insurance company outreach begun
- [ ] $5,000 MRR milestone
- [ ] First enterprise demo call

### Milestone 6 — Series A Foundation (Month 12)
- [ ] $50,000 MRR
- [ ] Insurance company LOI signed
- [ ] 5+ enterprise clients
- [ ] First engineer hire
- [ ] YC application / investor outreach

---

## 16. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| LangChain API changes break SDK | High | High | Pin to specific versions, maintain changelog |
| Users don't upgrade from free to paid | Medium | High | Hard usage limits on free tier, clear upgrade prompts |
| Big tech builds a free competitor | Medium | High | Move faster, own the "local-first" brand positioning |
| Anomaly model has high false positive rate | Medium | Medium | Let users tune thresholds, label false positives to retrain |
| Engine crashes and loses trace data | Low | High | WAL database mode, auto-restart, daily backups |
| Legal issues with monitoring agent activity | Low | High | ToS clearly states user is monitoring their own agents |
| Solo founder burnout | Medium | Critical | Strict weekly milestone scope, no scope creep |

---

## 17. Out of Scope (V1)

These features will NOT be built in V1 to keep scope manageable:

- Windows native support (Mac + Linux only in V1)
- Mobile dashboard (desktop browser only)
- Multi-cloud deployment
- Real-time collaboration (multiple engineers on one dashboard)
- AI agent behavior benchmarking
- Automated remediation (auto-fix agent issues)
- Integration with external ticketing systems (Jira, Linear)
- Custom model training UI (done manually via CLI in V1)
- White-label licensing
- Multi-tenancy (one installation per customer in V1)

---

*This document is a living specification. Update it as decisions are made and priorities shift.*  
*Last updated: March 2026*