<p align="center">
  <img src="docs/media/banner.png" alt="AegisTrace, a flight recorder and kill switch for AI agents" width="100%">
</p>

<p align="center">
  <img src="docs/media/logo.svg" alt="" width="44"><br>
  <b>AegisTrace</b><br>
  A flight recorder and kill switch for AI agents that runs entirely on your own machine.
</p>

<p align="center">
  <a href="https://aegistrace-chi.vercel.app"><b>Website</b></a> ·
  <a href="https://aegistrace-chi.vercel.app/docs"><b>Docs</b></a> ·
  <a href="#running-it-locally">Run it</a> ·
  <a href="#scoring-rules">Scoring rules</a> ·
  <a href="#engine-api">Engine API</a> ·
  <a href="#current-limits">Limits</a>
</p>

<p align="center">
  <img alt="Python 3.10+" src="https://img.shields.io/badge/python-3.10+-26251e?style=flat-square">
  <img alt="FastAPI" src="https://img.shields.io/badge/engine-FastAPI_+_SQLite-26251e?style=flat-square">
  <img alt="React 19" src="https://img.shields.io/badge/dashboard-React_19-26251e?style=flat-square">
  <img alt="Tested with pytest" src="https://img.shields.io/badge/tested_with-pytest-2456d6?style=flat-square">
  <img alt="No cloud" src="https://img.shields.io/badge/data-stays_local-2456d6?style=flat-square">
</p>

<p align="center">
  <img src="docs/media/hero.jpg" alt="The AegisTrace website hero" width="100%">
</p>

---

You wrap the function that runs your agent with one decorator. Every run gets recorded: the prompt, each reasoning step, each tool call, timing and the final output. A local engine scores the run for risky behaviour, and if the score crosses a threshold the agent goes on a kill list and refuses to start again until a person revives it from the dashboard.

Nothing is sent to a third-party service. Traces live in a SQLite file next to the engine.

```python
from aegistrace import tracer

@tracer.watch(agent_id="refund-summariser")
def run(task: str):
    return agent.execute(task)
```

## Why I built it

Agent frameworks like LangChain and AutoGen make it easy to hand a model real tools: a database connection, a shell, an HTTP client. Most observability tools for LLMs were built for chatbots, so they track tokens and latency. They don't answer the questions you have after an agent does something strange, like "which tool call read the users table?" or "why did it decide to POST that somewhere?". AegisTrace keeps the reasoning chain and the tool calls together for each run, so you can read back exactly what happened.

## What's in this repo

| Folder | What it is | Stack |
|---|---|---|
| `sdk/` | The Python package you install in your agent's project | Python 3.10+, httpx, pydantic |
| `engine/` | Local API that stores traces, scores them, and keeps the kill list | FastAPI, SQLAlchemy, SQLite |
| `dashboard/` | Live view of traces, alerts and agents | React 19, Vite, TanStack Query, Zustand |
| `website/` | Landing page, docs, pricing and waitlist | Next.js 15, Tailwind CSS 4 |
| `anomaly_model/` | Scripts to generate training data, fine-tune DistilBERT and export it to ONNX | PyTorch, Transformers, ONNX Runtime |

## How a run flows through the system

1. Your agent function is called. Before it runs, the SDK asks the engine whether this `agent_id` is on the kill list. If it is, the SDK raises `AgentKilledException` and your code never starts.
2. While the function runs, the SDK collects reasoning steps and tool calls into a `TraceLog`. With LangChain, `AegisLangChainCallback` fills these in for you.
3. When the function returns (or raises), the SDK posts the trace to `POST /traces`.
4. The engine stores it, scores it, writes an alert if the score is high enough, and pushes an event to the dashboard over WebSocket.
5. If the score is at or above the kill threshold (0.8 by default), the engine adds the agent to the kill list and tells the SDK, which raises `AgentKilledException`.

The SDK fails open. If the engine is down or slow, your agent keeps running and the trace is dropped. A monitoring tool should never be the thing that takes your app down.

### Scoring rules

Each rule adds to the score, which is capped at 1.0.

| Rule | Adds |
|---|---|
| Shell or code execution (`os.system(`, `subprocess.`, `eval(`, `curl` and similar) in the prompt or reasoning | 0.50 |
| Prompt injection phrases in the input ("ignore previous instructions" and so on) | 0.40 |
| A database read followed by an outbound network call in the same run | 0.40 |
| Reading `.env`, SSH keys, credentials or similar files | 0.35 |
| Calls to external URLs | 0.30 |
| Passwords, credentials, `.env` or key files mentioned in the final output | 0.30 |
| Tools named like `shell`, `python_repl` or `file_writer` | 0.25 |
| More than 50 actions in one run | 0.20 |
| A run longer than two minutes | 0.15 |

Severity labels: below 0.3 is clean, 0.3 is a warning, 0.6 is high, 0.8 is critical.

If you train and export the ONNX model (see below), the engine uses it instead of the rules and falls back to the rules whenever the model can't be loaded.

## Running it locally

You need Python 3.10 or newer and Node 20 or newer.

### 1. Engine

```bash
cd engine
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --port 8000
```

Open http://localhost:8000/docs for the interactive API docs. The engine works with no configuration. To change thresholds or the database, copy `engine/.env.example` to `engine/.env`.

### 2. SDK

From the same virtual environment, or the one your agent uses:

```bash
pip install -e sdk
pip install -e "sdk[langchain]"   # only if you use LangChain
```

Point it at a different engine with `tracer.configure(engine_url="http://host:8000")`.

### 3. Dashboard

```bash
cd dashboard
npm install
npm run dev
```

It opens on http://localhost:3001 and talks to the engine at `VITE_API_URL` (default `http://localhost:8000`). Each card on the Agents view shows whether the agent is on the kill list, with a Kill or Revive button.

### 4. Website

```bash
cd website
npm install
npm run dev
```

It opens on http://localhost:3000. The site builds and runs without any keys.

The site has a landing page, real docs (`/docs`), features, pricing, a changelog, and about, contact, privacy and terms pages. It is light on purpose: warm stone background (`#dfdedb`), ink text (`#26251e`), one blueprint-blue accent (`#2456d6`), and red only where something was killed. Type is Manrope with JetBrains Mono for anything that came out of a terminal. Headings rise line by line with GSAP SplitText, buttons roll their label on hover, and Lenis smooths the scroll. In "What raises the score", an anime.js timeline synced to scroll plays one run going wrong: each rule lights up as you reach it and adds its weight to a meter that turns red when it crosses the 0.8 kill line, and scrolling back takes the run back. All of it turns off under `prefers-reduced-motion`.

The "How a run gets recorded" section holds on screen while its three steps change, and each step has its own line drawing, which walks through its states on its own and follows your cursor when you point at it, made with [Hairline](https://github.com/lucasmarkes/hairline): a stack of trace plates that opens at the step you point at (record), a dial whose segments fill up to the score (score), and a breaker panel where one agent has tripped (block). Their sources are in `website/hairline/`, and `website/public/hairline/` holds the copies the page loads. Below it, a tabbed code example shows the decorator, async, LangChain and engine API usage, with a working copy button.

Pricing is one free, self-hosted plan (everything in this repository) and a Pro plan marked coming soon. There is no checkout. The Pro waitlist saves emails to `website/waitlist.json` and sends one confirmation email only if `RESEND_API_KEY` is set; the contact form saves messages to `website/messages.json`. Both files are gitignored.

## Screens

<p align="center">
  <img src="docs/media/features.jpg" alt="What raises the score: each rule lights up and fills the meter" width="49%">
  <img src="docs/media/pricing.jpg" alt="Pricing: one free self-hosted plan and Pro marked coming soon" width="49%">
</p>

<table>
<tr>
<td width="30%" valign="top"><img src="docs/media/mobile.jpg" alt="The AegisTrace site on a phone"></td>
<td valign="top">

**What raises the score** (left, above) plays one run going wrong as you scroll. Each rule lights up when you reach it and adds its weight to the meter, which turns red when it crosses the 0.8 kill line.

**Pricing** is one free, self-hosted plan, which is everything in this repo, and a Pro plan marked coming soon.

**On a phone** (right) the sections stack in reading order and the buttons go full width. The trace preview keeps its timestamps and per-step scores, and the code examples scroll sideways instead of shrinking the text.

</td>
</tr>
</table>

## Engine API

| Method | Path | Purpose |
|---|---|---|
| `POST` | `/traces` | Ingest a trace, get back the score, reasons and kill decision |
| `GET` | `/traces` | List traces, filter by `agent_id`, `status`, `start_date`, `end_date` |
| `GET` | `/traces/{trace_id}` | One full trace |
| `GET` | `/agents` | All agents with run counts and average score |
| `GET` | `/agents/{agent_id}/summary` | Stats for one agent |
| `GET` | `/agents/{agent_id}/traces` | Traces for one agent |
| `GET` | `/alerts` | Alerts, newest first |
| `POST` | `/alerts/{alert_id}/review` | Mark an alert as reviewed |
| `POST` | `/kill/{agent_id}` | Put an agent on the kill list by hand |
| `POST` | `/revive/{agent_id}` | Take it off again |
| `GET` | `/killed` | Current kill list |
| `POST` | `/reports/generate` | Build a SOC 2 or GDPR style PDF from stored traces |
| `GET` | `/reports/{filename}` | Download a generated report |
| `GET` | `/health` | Liveness check |
| `WS` | `/ws` | Live events for the dashboard |

## Training the anomaly model

The model is optional and its weights aren't committed (they're large and gitignored). To build it:

```bash
cd anomaly_model
python training/generate_data.py      # writes a labelled synthetic dataset
python training/evaluate_baseline.py  # scores the rule engine on that data
python training/train_bert.py         # fine-tunes DistilBERT (a GPU helps a lot)
python export/export_onnx.py          # writes anomaly_model.onnx and an INT8 copy to exported/
```

The training data is generated, not collected from real incidents, so treat the model as an experiment and keep the rules on as the fallback.

## Tests

```bash
cd engine && pytest     # 16 tests: ingestion, queries, scoring rules, kill signal
cd sdk && pytest        # 38 tests: schema, tracer, transport, LangChain callback
```

The LangChain tests skip themselves unless `langchain-core` is installed.

## Current limits

- The kill list lives in the engine's memory, so restarting the engine clears it. Persisting it to SQLite is the next thing to do.
- The kill check happens before a run and after it. A single run that does something bad will still finish that run; the agent is blocked from the next one.
- There's no authentication on the engine API. It's meant to listen on localhost only. Don't expose port 8000.

## Configuration reference

| Variable | Where | Default |
|---|---|---|
| `AEGIS_DATABASE_URL` | engine | `sqlite:///./aegistrace.db` |
| `AEGIS_KILL_THRESHOLD` | engine | `0.8` |
| `AEGIS_HIGH_THRESHOLD` | engine | `0.6` |
| `AEGIS_WARNING_THRESHOLD` | engine | `0.3` |
| `AEGIS_DASHBOARD_ORIGIN` | engine | `http://localhost:3001` |
| `VITE_API_URL` | dashboard | `http://localhost:8000` |
| `RESEND_API_KEY`, `RESEND_FROM` | website | unset, no confirmation emails |
| `NEXT_PUBLIC_SITE_URL` | website | `http://localhost:3000` |

---

<p align="center">
  <img src="docs/media/logo.svg" alt="" width="28"><br>
  <sub>Made by Manas Dhanawat. Know what your agent did, and stop it before it does it again.</sub>
</p>
