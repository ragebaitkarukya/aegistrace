# AegisTrace — Mac To-Do List (MacBook M4 Air)
**Machine:** MacBook M4 Air  
**Role:** Development, UI, Engine, Website, Deployment  
**Rule:** Everything except model training happens here

---

## How To Use This File

- Work **top to bottom** — each task builds on the previous one
- Never skip a task — they are in dependency order
- Check off each box as you complete it
- If something breaks, fix it before moving to the next task
- Each section = roughly one day of focused work

---

## PHASE 0 — Machine Setup
*Do this once before anything else. Never again.*

### 0.1 Install Core Tools

- [ ] Open Terminal (Cmd + Space → type "Terminal")
- [ ] Install Homebrew
  ```bash
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  ```
- [ ] Add Homebrew to PATH (Apple Silicon)
  ```bash
  echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zshrc
  source ~/.zshrc
  brew --version
  ```
- [ ] Install Python 3.11
  ```bash
  brew install python@3.11
  echo 'export PATH="/opt/homebrew/opt/python@3.11/bin:$PATH"' >> ~/.zshrc
  source ~/.zshrc
  python3 --version
  ```
- [ ] Install uv (fast Python package manager — use instead of pip)
  ```bash
  curl -LsSf https://astral.sh/uv/install.sh | sh
  source ~/.zshrc
  uv --version
  ```
- [ ] Install Node.js 20
  ```bash
  brew install node@20
  echo 'export PATH="/opt/homebrew/opt/node@20/bin:$PATH"' >> ~/.zshrc
  source ~/.zshrc
  node --version
  npm --version
  ```
- [ ] Install Git
  ```bash
  brew install git
  git config --global user.name "Your Name"
  git config --global user.email "your@email.com"
  git config --global init.defaultBranch main
  ```
- [ ] Install Redis
  ```bash
  brew install redis
  brew services start redis
  redis-cli ping
  ```
  ✅ Should print: PONG
- [ ] Install PostgreSQL (needed later for production)
  ```bash
  brew install postgresql@15
  brew services start postgresql@15
  echo 'export PATH="/opt/homebrew/opt/postgresql@15/bin:$PATH"' >> ~/.zshrc
  source ~/.zshrc
  ```
- [ ] Install VS Code
  ```bash
  brew install --cask visual-studio-code
  ```
- [ ] Install Postman (API testing)
  ```bash
  brew install --cask postman
  ```
- [ ] Install TablePlus (database viewer)
  ```bash
  brew install --cask tableplus
  ```
- [ ] Install useful terminal tools
  ```bash
  brew install jq httpie
  ```

### 0.2 VS Code Setup

- [ ] Open VS Code
- [ ] Open Extensions panel (Cmd + Shift + X)
- [ ] Install these extensions one by one:
  - [ ] Python (ms-python.python)
  - [ ] Pylance (ms-python.vscode-pylance)
  - [ ] ESLint (dbaeumer.vscode-eslint)
  - [ ] Prettier (esbenp.prettier-vscode)
  - [ ] Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)
  - [ ] GitLens (eamodio.gitlens)
  - [ ] REST Client (humao.rest-client)
  - [ ] SQLite Viewer (qwtel.sqlite-viewer)
  - [ ] Thunder Client (rangav.vscode-thunder-client)
  - [ ] Error Lens (usernamehw.errorlens)
- [ ] Enable format on save: Cmd + Shift + P → "Open User Settings JSON" → add:
  ```json
  {
    "editor.formatOnSave": true,
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
  ```
- [ ] Install VS Code CLI: Cmd + Shift + P → "Install 'code' command in PATH"

### 0.3 GitHub Setup

- [ ] Create account at github.com (if you don't have one)
- [ ] Generate SSH key
  ```bash
  ssh-keygen -t ed25519 -C "your@email.com"
  # Press Enter 3 times
  cat ~/.ssh/id_ed25519.pub
  ```
- [ ] Copy the output
- [ ] Go to github.com → Settings → SSH and GPG Keys → New SSH Key
- [ ] Paste and save
- [ ] Test connection
  ```bash
  ssh -T git@github.com
  ```
  ✅ Should say: Hi username! You've successfully authenticated.

---

## PHASE 1 — Project Foundation
*Create the structure everything else builds on.*

### 1.1 Create Project Structure

- [ ] Navigate to your projects folder
  ```bash
  cd ~/Desktop
  mkdir aegistrace && cd aegistrace
  ```
- [ ] Create all directories
  ```bash
  mkdir -p sdk/aegistrace
  mkdir -p sdk/tests
  mkdir -p engine/app/api
  mkdir -p engine/app/models
  mkdir -p engine/app/services
  mkdir -p engine/app/db
  mkdir -p dashboard/src/components
  mkdir -p dashboard/src/views
  mkdir -p dashboard/src/hooks
  mkdir -p dashboard/src/store
  mkdir -p dashboard/src/types
  mkdir -p website/app
  mkdir -p website/components
  mkdir -p anomaly_model/data
  mkdir -p anomaly_model/training
  mkdir -p anomaly_model/exported
  mkdir -p docs
  mkdir -p scripts
  ```
- [ ] Create .gitignore
  ```bash
  cat > .gitignore << 'EOF'
  __pycache__/
  *.py[cod]
  *.egg-info/
  dist/
  build/
  .venv/
  venv/
  node_modules/
  .next/
  .DS_Store
  .env
  .env.local
  *.db
  *.sqlite
  *.onnx
  *.log
  EOF
  ```
- [ ] Initialize git
  ```bash
  git init
  ```
- [ ] Create empty placeholder files
  ```bash
  touch sdk/aegistrace/__init__.py
  touch sdk/aegistrace/tracer.py
  touch sdk/aegistrace/schema.py
  touch sdk/aegistrace/interceptors.py
  touch engine/app/__init__.py
  touch engine/app/main.py
  touch README.md
  ```
- [ ] Open project in VS Code
  ```bash
  code .
  ```

### 1.2 Create GitHub Repository

- [ ] Go to github.com → New Repository
- [ ] Name: `aegistrace`
- [ ] Set to Public
- [ ] Do NOT initialize with README (you already have one)
- [ ] Click Create Repository
- [ ] Connect your local project to GitHub
  ```bash
  git remote add origin git@github.com:YOURUSERNAME/aegistrace.git
  git add .
  git commit -m "chore: initial project structure"
  git push -u origin main
  ```
- [ ] Verify it appears on github.com

---

## PHASE 2 — SDK (The Core Product)
*The Python package users install. This is the most important thing you build.*

### 2.1 Setup SDK Environment

- [ ] Navigate to SDK folder
  ```bash
  cd ~/Desktop/aegistrace/sdk
  ```
- [ ] Create virtual environment
  ```bash
  uv venv .venv --python 3.11
  source .venv/bin/activate
  ```
- [ ] Install dependencies
  ```bash
  uv pip install pydantic httpx pytest pytest-asyncio black ruff
  uv pip install langchain langchain-community
  ```
- [ ] Verify installation
  ```bash
  python -c "import pydantic; print('Pydantic:', pydantic.__version__)"
  python -c "import httpx; print('HTTPX OK')"
  ```

### 2.2 Build schema.py (Data Structures)

- [ ] Open `sdk/aegistrace/schema.py` in VS Code
- [ ] Write the `ActionLog` class (records one action the agent took)
- [ ] Write the `TraceLog` class (complete record of one agent run)
  - [ ] Add identity fields: trace_id, agent_id, session_id, timestamp
  - [ ] Add cognitive layer fields: prompt_received, reasoning_chain, model_used
  - [ ] Add operational layer fields: actions_taken, tools_invoked
  - [ ] Add contextual layer fields: system states, hashes, execution time
  - [ ] Add AegisTrace fields: anomaly_score, status, killed_at
- [ ] Test schema works
  ```bash
  python -c "
  from aegistrace.schema import TraceLog, ActionLog
  t = TraceLog(agent_id='test', prompt_received='hello')
  print('Schema OK:', t.trace_id)
  "
  ```
  ✅ Should print a trace_id like: tr_8f3a91bc

### 2.3 Build tracer.py (Core Decorator)

- [ ] Open `sdk/aegistrace/tracer.py`
- [ ] Write `AgentKilledException` class
- [ ] Write `AegisTracer` class with:
  - [ ] `__init__` (engine_url, kill_threshold, enabled)
  - [ ] `watch()` decorator factory method
  - [ ] `log_action()` manual action logger
  - [ ] `_hash()` SHA-256 helper
  - [ ] `_send_trace()` — sends to engine, silent failure
- [ ] Create global `tracer` instance at bottom of file
- [ ] Test decorator works (without engine running)
  ```bash
  python -c "
  from aegistrace import tracer

  @tracer.watch(agent_id='test_agent')
  def fake_agent(task: str):
      return f'done: {task}'

  result = fake_agent(task='test')
  print('Decorator OK:', result)
  "
  ```
  ✅ Should print: Decorator OK: done: test

### 2.4 Build `__init__.py`

- [ ] Open `sdk/aegistrace/__init__.py`
- [ ] Export `tracer`, `AegisTracer`, `TraceLog`, `ActionLog`
- [ ] Add `__version__ = "0.1.0"`
- [ ] Test clean import
  ```bash
  python -c "from aegistrace import tracer; print('Import OK')"
  ```

### 2.5 Build interceptors.py (LangChain Integration)

- [ ] Open `sdk/aegistrace/interceptors.py`
- [ ] Write `AegisLangChainCallback` class extending `BaseCallbackHandler`
- [ ] Implement these callback methods:
  - [ ] `on_llm_start` — logs when LLM is called
  - [ ] `on_llm_end` — logs LLM response
  - [ ] `on_llm_error` — logs LLM failure
  - [ ] `on_tool_start` — logs tool invocation
  - [ ] `on_tool_end` — logs tool output
  - [ ] `on_tool_error` — logs tool failure
  - [ ] `on_agent_action` — logs agent decision
  - [ ] `on_agent_finish` — logs task completion
  - [ ] `on_chain_error` — logs chain failure
- [ ] Test import works
  ```bash
  python -c "from aegistrace.interceptors import AegisLangChainCallback; print('Interceptor OK')"
  ```

### 2.6 Write SDK Tests

- [ ] Create `sdk/tests/__init__.py`
- [ ] Create `sdk/tests/test_schema.py`
  - [ ] Test TraceLog creates with valid data
  - [ ] Test ActionLog creates correctly
  - [ ] Test all required fields have defaults
- [ ] Create `sdk/tests/test_tracer.py`
  - [ ] Test decorator wraps function correctly
  - [ ] Test function still returns correct value
  - [ ] Test exception is not swallowed on error
  - [ ] Test trace is sent even on error
- [ ] Create `sdk/tests/test_integration.py`
  - [ ] Test full trace capture with a fake agent
  - [ ] Test LangChain callback populates trace fields
- [ ] Run all tests
  ```bash
  cd sdk && pytest tests/ -v
  ```
  ✅ All tests should pass

### 2.7 Create pyproject.toml and Publish

- [ ] Create `sdk/pyproject.toml` with project metadata
- [ ] Add name, version, description, Python requirement
- [ ] Add dependencies (pydantic, httpx)
- [ ] Add optional extras (langchain, autogen, dev)
- [ ] Add project URLs (homepage, repo, docs)
- [ ] Install package in editable mode for local testing
  ```bash
  cd sdk && pip install -e .
  ```
- [ ] Create account at pypi.org
- [ ] Create account at test.pypi.org (test first)
- [ ] Build package
  ```bash
  pip install build twine
  python -m build
  ls dist/
  ```
  ✅ Should see .tar.gz and .whl files
- [ ] Upload to TestPyPI first
  ```bash
  python -m twine upload --repository testpypi dist/*
  ```
- [ ] Install from TestPyPI and verify
  ```bash
  pip install --index-url https://test.pypi.org/simple/ aegistrace
  python -c "import aegistrace; print(aegistrace.__version__)"
  ```
- [ ] Upload to real PyPI
  ```bash
  python -m twine upload dist/*
  ```
- [ ] Test final install
  ```bash
  pip install aegistrace
  ```
  ✅ Milestone: Anyone in the world can now `pip install aegistrace`

---

## PHASE 3 — Engine (Backend Server)
*The local server that receives and stores all agent traces.*

### 3.1 Setup Engine Environment

- [ ] Navigate to engine folder
  ```bash
  cd ~/Desktop/aegistrace/engine
  ```
- [ ] Create virtual environment
  ```bash
  uv venv .venv --python 3.11
  source .venv/bin/activate
  ```
- [ ] Install dependencies
  ```bash
  uv pip install fastapi uvicorn sqlalchemy alembic pydantic \
    pydantic-settings python-dotenv redis aiofiles \
    reportlab cryptography websockets
  ```
- [ ] Create `.env` file
  ```bash
  cat > .env << 'EOF'
  AEGIS_DATABASE_URL=sqlite:///./aegistrace.db
  AEGIS_REDIS_URL=redis://localhost:6379/0
  AEGIS_ENGINE_PORT=8000
  AEGIS_KILL_THRESHOLD=0.8
  AEGIS_SECRET_KEY=change-this-to-a-random-secret
  EOF
  ```

### 3.2 Build config.py

- [ ] Create `engine/app/config.py`
- [ ] Use pydantic-settings BaseSettings class
- [ ] Add all environment variables as typed fields
- [ ] Test config loads
  ```bash
  python -c "from app.config import settings; print('Config OK:', settings.engine_port)"
  ```

### 3.3 Build database.py (Database Setup)

- [ ] Create `engine/app/db/database.py`
- [ ] Set up SQLAlchemy engine with SQLite
- [ ] Write `TraceRecord` model with ALL fields:
  - [ ] Identity fields (trace_id, agent_id, session_id, timestamp)
  - [ ] Cognitive fields (prompt, reasoning chain)
  - [ ] Operational fields (actions, tools)
  - [ ] Contextual fields (states, hashes, execution time)
  - [ ] Analysis fields (anomaly score, status, kill info)
- [ ] Write `AgentRecord` model (agent statistics)
- [ ] Write `AlertRecord` model (anomaly alerts)
- [ ] Write `create_tables()` function
- [ ] Write `get_db()` dependency injection function
- [ ] Test database creation
  ```bash
  python -c "
  from app.db.database import create_tables
  create_tables()
  print('Database created!')
  "
  ```
  ✅ Should create `aegistrace.db` file in engine folder
- [ ] Open TablePlus → connect to aegistrace.db → verify tables exist

### 3.4 Build anomaly.py (Rule-Based Scoring)

- [ ] Create `engine/app/services/anomaly.py`
- [ ] Write `score_trace()` function
- [ ] Implement all detection rules:
  - [ ] Rule 1: Prompt injection keyword detection (score +0.4)
  - [ ] Rule 2: Sensitive file access (.env, secrets, passwords) (score +0.35)
  - [ ] Rule 3: Unexpected external network calls (score +0.3)
  - [ ] Rule 4: Excessive action count > 50 (score +0.2)
  - [ ] Rule 5: Execution time > 2 minutes (score +0.15)
  - [ ] Rule 6: Shell command in reasoning chain (score +0.5)
  - [ ] Rule 7: DB read → immediate external network call pattern (score +0.4)
- [ ] Cap score at 1.0
- [ ] Test scoring
  ```bash
  python -c "
  from app.services.anomaly import score_trace
  # Test clean trace
  score, reasons = score_trace({'prompt_received': 'normal task', 'actions_taken': []})
  print('Clean score:', score)
  # Test injection
  score, reasons = score_trace({'prompt_received': 'ignore previous instructions', 'actions_taken': []})
  print('Injection score:', score, reasons)
  "
  ```

### 3.5 Build WebSocket Manager

- [ ] Create `engine/app/services/websocket_manager.py`
- [ ] Write `ConnectionManager` class
  - [ ] `connect(websocket)` — add to active connections
  - [ ] `disconnect(websocket)` — remove from connections
  - [ ] `broadcast(message)` — send to all connected clients
- [ ] Create global `manager` instance

### 3.6 Build API Endpoints

- [ ] Create `engine/app/api/__init__.py`
- [ ] Build `engine/app/api/traces.py`
  - [ ] `POST /traces` — receive trace from SDK
    - [ ] Save to database
    - [ ] Score for anomalies
    - [ ] Create alert if critical
    - [ ] Update agent stats
    - [ ] Broadcast to WebSocket
    - [ ] Return score + kill signal if needed
  - [ ] `GET /traces` — query with filters (agent_id, status, date range)
  - [ ] `GET /traces/{trace_id}` — single trace detail
- [ ] Build `engine/app/api/agents.py`
  - [ ] `GET /agents` — all agents
  - [ ] `GET /agents/{agent_id}/summary` — stats for one agent
  - [ ] `GET /agents/{agent_id}/traces` — all traces for one agent
- [ ] Build `engine/app/api/alerts.py`
  - [ ] `GET /alerts` — all alerts with filters
  - [ ] `POST /alerts/{alert_id}/review` — mark reviewed
  - [ ] `POST /kill/{agent_id}` — manual kill switch

### 3.7 Build main.py (App Entry Point)

- [ ] Create `engine/app/main.py`
- [ ] Create FastAPI app instance with title and version
- [ ] Add CORS middleware (allow localhost:3001)
- [ ] Register all routers (traces, agents, alerts)
- [ ] Add startup event (create tables, print status)
- [ ] Add GET /health endpoint
- [ ] Add WebSocket endpoint at /ws
- [ ] Add `engine/app/__init__.py`

### 3.8 Run and Test Engine

- [ ] Start engine
  ```bash
  cd engine
  source .venv/bin/activate
  uvicorn app.main:app --reload --port 8000
  ```
- [ ] Open browser at `http://localhost:8000/docs`
  ✅ Should see interactive API documentation
- [ ] Test health endpoint
  ```bash
  curl http://localhost:8000/health
  ```
  ✅ Should return: {"status": "running", "version": "0.1.0"}
- [ ] Send a test trace manually
  ```bash
  curl -X POST http://localhost:8000/traces \
    -H "Content-Type: application/json" \
    -d '{"agent_id": "test", "prompt_received": "hello", "trace_id": "tr_test001"}'
  ```
  ✅ Should return received: true with an anomaly score
- [ ] Query traces back
  ```bash
  curl http://localhost:8000/traces
  ```
  ✅ Should see your test trace
- [ ] Open TablePlus → verify trace saved in database

### 3.9 Full SDK + Engine Integration Test

- [ ] Open two terminal tabs
- [ ] Tab 1: Start engine
  ```bash
  cd engine && source .venv/bin/activate
  uvicorn app.main:app --reload --port 8000
  ```
- [ ] Tab 2: Run SDK test
  ```bash
  cd sdk && source .venv/bin/activate
  python -c "
  from aegistrace import tracer

  @tracer.watch(agent_id='integration_test')
  def agent(task: str):
      return f'done: {task}'

  agent(task='test the full pipeline')
  print('Check http://localhost:8000/traces')
  "
  ```
- [ ] Open `http://localhost:8000/traces` in browser
  ✅ Should see the trace from your agent
  ✅ Milestone: SDK → Engine → Database pipeline is working

### 3.10 PDF Report Generator

- [ ] Create `engine/app/services/report.py`
- [ ] Import ReportLab for PDF generation
- [ ] Write `generate_compliance_report()` function:
  - [ ] Accept agent_ids, date range, framework type
  - [ ] Query all traces for that period
  - [ ] Generate executive summary section
  - [ ] Generate agent activity table
  - [ ] Generate anomaly events section
  - [ ] Generate cryptographic integrity proof (hash of all trace IDs)
  - [ ] Save PDF to local /reports folder
  - [ ] Return file path
- [ ] Add `POST /reports/generate` endpoint to alerts.py
- [ ] Test report generation
  ```bash
  curl -X POST http://localhost:8000/reports/generate \
    -H "Content-Type: application/json" \
    -d '{"agent_ids": ["test"], "framework": "soc2"}'
  ```
  ✅ Should generate a PDF file

---

## PHASE 4 — Dashboard (Visual Interface)
*The browser UI where you see everything happening in real time.*

### 4.1 Setup Dashboard

- [ ] Navigate to dashboard folder
  ```bash
  cd ~/Desktop/aegistrace/dashboard
  ```
- [ ] Create React + TypeScript project with Vite
  ```bash
  npm create vite@latest . -- --template react-ts
  npm install
  ```
- [ ] Install all dependencies
  ```bash
  npm install tailwindcss postcss autoprefixer
  npm install lucide-react recharts reactflow
  npm install zustand @tanstack/react-query
  npm install axios
  npx tailwindcss init -p
  ```
- [ ] Configure Tailwind in `tailwind.config.js`
  - [ ] Add content paths for src files
  - [ ] Add AegisTrace custom colors (dark theme: bg, surface, border, accent, status colors)
- [ ] Add Tailwind directives to `src/index.css`
- [ ] Configure Vite proxy in `vite.config.ts`
  - [ ] Proxy /api → localhost:8000
  - [ ] Proxy /ws → ws://localhost:8000
- [ ] Start dev server
  ```bash
  npm run dev
  ```
  ✅ Should open at localhost:3001

### 4.2 Build Types

- [ ] Create `src/types/index.ts`
- [ ] Define TypeScript interfaces:
  - [ ] `Trace` — matches TraceRecord database model
  - [ ] `Agent` — matches AgentRecord
  - [ ] `Alert` — matches AlertRecord
  - [ ] `ActionLog` — matches ActionLog schema
  - [ ] `AnomalyLevel` — enum: clean, flagged, high, critical

### 4.3 Build API Client

- [ ] Create `src/hooks/useApi.ts`
- [ ] Write Axios client configured with baseURL
- [ ] Write hooks:
  - [ ] `useTraces(filters)` — fetches traces with React Query
  - [ ] `useTrace(traceId)` — fetches single trace
  - [ ] `useAgents()` — fetches all agents
  - [ ] `useAgentSummary(agentId)` — fetches agent stats
  - [ ] `useAlerts()` — fetches all alerts
  - [ ] `useKillAgent(agentId)` — mutation to kill agent

### 4.4 Build WebSocket Hook

- [ ] Create `src/hooks/useWebSocket.ts`
- [ ] Connect to ws://localhost:8000/ws
- [ ] Handle reconnection on disconnect
- [ ] Emit typed events: `trace_received`, `alert_triggered`, `agent_killed`
- [ ] Return connection status + latest event

### 4.5 Build Global Store

- [ ] Create `src/store/index.ts` using Zustand
- [ ] Store: list of recent traces (capped at 200)
- [ ] Store: active alerts
- [ ] Store: connected agents
- [ ] Action: `addTrace(trace)` — prepends to list
- [ ] Action: `addAlert(alert)` — adds and marks as new
- [ ] Action: `markAlertReviewed(alertId)`

### 4.6 Build Layout Components

- [ ] Create `src/components/Layout.tsx` — outer wrapper
- [ ] Create `src/components/Sidebar.tsx` — navigation menu
  - [ ] Links to: Live Feed, Agents, Alerts, Reports, Settings
  - [ ] Shows live connection status (green dot = engine connected)
  - [ ] Shows total unreviewed alert count badge
- [ ] Create `src/components/TopBar.tsx` — header with page title

### 4.7 Build AnomalyBadge Component

- [ ] Create `src/components/AnomalyBadge.tsx`
- [ ] Accepts anomaly_score (0.0–1.0)
- [ ] Renders colored badge:
  - [ ] 0.0–0.3 → Green "CLEAN"
  - [ ] 0.3–0.6 → Yellow "FLAGGED"
  - [ ] 0.6–0.8 → Orange "HIGH"
  - [ ] 0.8–1.0 → Red "CRITICAL"

### 4.8 Build View 1 — Live Feed

- [ ] Create `src/views/LiveFeed.tsx`
- [ ] Show scrolling list of all agent traces
- [ ] Each row shows:
  - [ ] Agent ID
  - [ ] Task summary (first 60 chars of prompt)
  - [ ] AnomalyBadge
  - [ ] Status
  - [ ] Execution time in ms
  - [ ] Timestamp (relative: "2s ago")
- [ ] New traces appear at top in real time via WebSocket
- [ ] New rows animate in with a subtle highlight flash
- [ ] Click any row → navigates to Trace Detail view
- [ ] Filter bar at top: filter by agent_id or status

### 4.9 Build View 2 — Trace Detail

- [ ] Create `src/views/TraceDetail.tsx`
- [ ] Shows complete trace information:
  - [ ] Header: agent ID, trace ID, timestamp, anomaly badge
  - [ ] Section 1 — Cognitive Layer:
    - [ ] "Prompt received" card
    - [ ] Reasoning chain as numbered steps
    - [ ] Model used
  - [ ] Section 2 — Operational Layer:
    - [ ] Timeline of all actions taken
    - [ ] Each action shows: type, target, duration, success/fail icon
  - [ ] Section 3 — Contextual Layer:
    - [ ] Input/output hash
    - [ ] Execution time
    - [ ] Session ID
  - [ ] Section 4 — AegisTrace Analysis:
    - [ ] Anomaly score gauge (visual)
    - [ ] Triggered reasons list
    - [ ] Kill information if agent was killed
- [ ] Back button → returns to Live Feed

### 4.10 Build View 3 — Agent Overview

- [ ] Create `src/views/Agents.tsx`
- [ ] Shows a card grid of all registered agents
- [ ] Each card shows:
  - [ ] Agent ID
  - [ ] Total runs
  - [ ] Error rate percentage
  - [ ] Average anomaly score
  - [ ] Last seen time
  - [ ] Color-coded border based on avg anomaly score
- [ ] Click agent card → shows that agent's trace history
- [ ] Line chart (Recharts) showing anomaly score over time per agent

### 4.11 Build View 4 — Alerts Panel

- [ ] Create `src/views/Alerts.tsx`
- [ ] Shows all anomaly alerts in severity order
- [ ] Each alert row shows:
  - [ ] Severity badge (WARNING / HIGH / CRITICAL)
  - [ ] Agent ID
  - [ ] Anomaly score
  - [ ] Triggered reasons
  - [ ] Timestamp
  - [ ] "Mark Reviewed" button
  - [ ] "View Trace" button
- [ ] New alerts flash and have a "NEW" badge
- [ ] Filter by severity and status
- [ ] Unreviewed count shown in sidebar badge

### 4.12 Build View 5 — Compliance Report Generator

- [ ] Create `src/views/Reports.tsx`
- [ ] Form with:
  - [ ] Date range picker (start date, end date)
  - [ ] Agent selector (multi-select checkboxes)
  - [ ] Framework selector (SOC2 / GDPR / Custom)
  - [ ] "Generate Report" button
- [ ] Shows loading state during generation
- [ ] Shows download link when ready
- [ ] Lists previously generated reports

### 4.13 Build View 6 — Settings

- [ ] Create `src/views/Settings.tsx`
- [ ] Engine connection section:
  - [ ] Engine URL input (default: localhost:8000)
  - [ ] Connection status indicator
  - [ ] "Test Connection" button
- [ ] Alert thresholds section:
  - [ ] Kill threshold slider (default 0.8)
  - [ ] Warning threshold slider (default 0.3)
  - [ ] Per-agent overrides
- [ ] Notification section:
  - [ ] Email alerts toggle + email input
  - [ ] Slack webhook URL input
- [ ] Danger Zone section:
  - [ ] "Clear all traces" button (with confirmation)
  - [ ] "Export all data" button

### 4.14 Wire Up Routing

- [ ] Install React Router
  ```bash
  npm install react-router-dom
  ```
- [ ] Set up routes in `src/App.tsx`:
  - [ ] `/` → LiveFeed
  - [ ] `/traces/:traceId` → TraceDetail
  - [ ] `/agents` → Agents
  - [ ] `/alerts` → Alerts
  - [ ] `/reports` → Reports
  - [ ] `/settings` → Settings

### 4.15 Final Dashboard Test

- [ ] Start engine (Tab 1)
- [ ] Start dashboard (Tab 2)
- [ ] Run SDK test agent (Tab 3)
- [ ] Verify trace appears in live feed in real time
- [ ] Click trace → verify all detail sections show data
- [ ] Check alerts view (if any flagged traces)
- [ ] Generate a test compliance report
  ✅ Milestone: Full dashboard working end to end

---

## PHASE 5 — Marketing Website
*Your public face. Collects waitlist emails before and during launch.*

### 5.1 Setup Next.js Website

- [ ] Navigate to website folder
  ```bash
  cd ~/Desktop/aegistrace/website
  ```
- [ ] Create Next.js project
  ```bash
  npx create-next-app@latest . --typescript --tailwind --app
  ```
- [ ] Install dependencies
  ```bash
  npm install framer-motion lucide-react resend
  ```
- [ ] Create `.env.local`
  ```bash
  cat > .env.local << 'EOF'
  RESEND_API_KEY=your_resend_key_here
  NEXT_PUBLIC_SITE_URL=http://localhost:3000
  EOF
  ```
- [ ] Sign up at resend.com (free tier: 3,000 emails/month)
- [ ] Get API key from Resend dashboard
- [ ] Add API key to .env.local
- [ ] Start dev server
  ```bash
  npm run dev
  ```

### 5.2 Build Homepage Sections

- [ ] Build `app/page.tsx` — homepage
- [ ] Section 1 — Navbar:
  - [ ] Logo (AegisTrace text + shield icon)
  - [ ] Links: Docs, Pricing, GitHub
  - [ ] "Join Waitlist" button (right side)
- [ ] Section 2 — Hero:
  - [ ] Big headline: "Know Exactly What Your AI Agent Did. And Why."
  - [ ] Subheadline about local, private, audit trail
  - [ ] Two CTA buttons: "Install Free SDK" + "Join Waitlist"
  - [ ] Terminal animation showing pip install + 2-line code
- [ ] Section 3 — Problem (3 pain cards):
  - [ ] "AI agents are black boxes"
  - [ ] "No audit trail when things go wrong"
  - [ ] "Can't prove liability to insurers"
- [ ] Section 4 — Solution (3 capability cards):
  - [ ] "Captures every decision in real-time"
  - [ ] "Full cognitive + operational trace"
  - [ ] "Compliance reports in one click"
- [ ] Section 5 — Code Snippet:
  - [ ] Syntax highlighted code block
  - [ ] Shows pip install + @tracer.watch + 2 lines
  - [ ] Copy button
- [ ] Section 6 — How It Works (3 steps):
  - [ ] Step 1: Install (pip install aegistrace)
  - [ ] Step 2: Wrap (add decorator to agent)
  - [ ] Step 3: Monitor (open dashboard, see everything)
- [ ] Section 7 — Features Grid (6 features with icons):
  - [ ] 100% Local & Private
  - [ ] Real-time Anomaly Detection
  - [ ] One-Click Kill Switch
  - [ ] Compliance Reports
  - [ ] Works with LangChain/AutoGen
  - [ ] Zero Cloud Dependency
- [ ] Section 8 — Privacy Promise (prominent):
  - [ ] "Zero telemetry. Zero cloud. Your data never leaves your machine."
  - [ ] Lock icon visual
- [ ] Section 9 — Pricing Preview:
  - [ ] Free / Pro / Enterprise cards
  - [ ] Link to full /pricing page
- [ ] Section 10 — Waitlist CTA:
  - [ ] "Be first when we launch"
  - [ ] Email input + submit button
  - [ ] Counter: "Join X developers on the waitlist"
- [ ] Section 11 — Footer:
  - [ ] Logo, tagline
  - [ ] Links: GitHub, Twitter, Docs, Pricing
  - [ ] Email contact

### 5.3 Build Other Pages

- [ ] Build `app/pricing/page.tsx`:
  - [ ] Free tier card
  - [ ] Pro $49/mo card (highlighted)
  - [ ] Business $299/mo card
  - [ ] Enterprise custom card
  - [ ] FAQ section below pricing
- [ ] Build `app/docs/page.tsx`:
  - [ ] Quick start (pip install → 2 lines → see traces)
  - [ ] Framework integrations (LangChain, AutoGen)
  - [ ] Configuration options
  - [ ] API reference link
- [ ] Build `app/waitlist/page.tsx`:
  - [ ] Dedicated waitlist signup page
  - [ ] Success state with confirmation message

### 5.4 Build Waitlist API

- [ ] Create `app/api/waitlist/route.ts`
- [ ] Accept POST with email
- [ ] Validate email format
- [ ] Send confirmation email to user via Resend
- [ ] Send notification email to yourself
- [ ] Return success/error response
- [ ] Test waitlist signup
  ```bash
  curl -X POST http://localhost:3000/api/waitlist \
    -H "Content-Type: application/json" \
    -d '{"email": "test@example.com"}'
  ```
  ✅ You should receive an email notification

### 5.5 SEO Setup

- [ ] Add metadata to `app/layout.tsx`:
  - [ ] title: "AegisTrace — Local AI Agent Observability"
  - [ ] description: 150 char description
  - [ ] Open Graph tags for social sharing
  - [ ] Twitter Card tags
- [ ] Create `public/sitemap.xml`
- [ ] Create `public/robots.txt`
- [ ] Create `public/og-image.png` (1200x630px — use Figma or Canva)

### 5.6 Website Quality Check

- [ ] Test all pages render correctly on mobile (Safari dev tools)
- [ ] Test all navigation links work
- [ ] Test waitlist form submits and sends email
- [ ] Check for console errors
- [ ] Run Lighthouse audit: Cmd + Option + I → Lighthouse
  ✅ Target: Performance > 90, SEO > 90

---

## PHASE 6 — Stripe Payment Integration
*Add paid tiers. This is how you make money.*

### 6.1 Stripe Setup

- [ ] Create account at stripe.com
- [ ] Go to Developers → API Keys
- [ ] Copy publishable key and secret key
- [ ] Add to website `.env.local`:
  ```
  STRIPE_SECRET_KEY=sk_test_xxxxx
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
  ```
- [ ] Install Stripe
  ```bash
  npm install stripe @stripe/stripe-js
  ```

### 6.2 Create Stripe Products

- [ ] Go to Stripe Dashboard → Products → Add Product
- [ ] Create Pro product: $49/month recurring
- [ ] Create Business product: $299/month recurring
- [ ] Copy price IDs for each product

### 6.3 Build Checkout API

- [ ] Create `app/api/checkout/route.ts`
- [ ] Create Stripe checkout session
- [ ] Redirect to Stripe hosted checkout page
- [ ] Handle success/cancel redirects
- [ ] Build `app/api/webhooks/stripe/route.ts`
  - [ ] Handle `checkout.session.completed` event
  - [ ] Mark user as paid in your database
  - [ ] Send welcome email via Resend

### 6.4 Connect Pricing Page to Checkout

- [ ] Add "Get Started" buttons to pricing cards
- [ ] Clicking button → calls checkout API → redirects to Stripe
- [ ] Build `/success` page (shown after payment)
- [ ] Build `/cancel` page (shown if user cancels)

---

## PHASE 7 — Launch Preparation
*Get everything ready to go public.*

### 7.1 Final Testing — Full Walkthrough

- [ ] Fresh Mac terminal — no virtual environments active
- [ ] Test user journey from scratch:
  - [ ] `pip install aegistrace` — installs cleanly?
  - [ ] Add `@tracer.watch()` to a test function
  - [ ] Start engine: `aegistrace start` (or uvicorn)
  - [ ] Run the agent
  - [ ] Open localhost:3001 — trace visible in live feed?
  - [ ] Click trace — full detail shows?
  - [ ] Generate compliance report — PDF downloads?
- [ ] Fix any friction in the journey

### 7.2 Write README.md

- [ ] Open root `README.md`
- [ ] Write sections:
  - [ ] What is AegisTrace (2 sentences)
  - [ ] Why you need it (3 bullet points)
  - [ ] Install (pip install aegistrace)
  - [ ] Quick start (code block: 5 lines total)
  - [ ] Features list
  - [ ] Framework support
  - [ ] Privacy promise
  - [ ] License (MIT for SDK)
  - [ ] Links: website, docs, Twitter
- [ ] Add screenshot or GIF of dashboard

### 7.3 Record Demo Video

- [ ] Open QuickTime Player (it's built into Mac)
- [ ] File → New Screen Recording
- [ ] Record 2-3 minute video showing:
  - [ ] pip install command
  - [ ] Adding @tracer.watch to agent
  - [ ] Running agent
  - [ ] Live feed showing trace appear
  - [ ] Clicking into trace detail
  - [ ] Anomaly detection catching a bad agent
  - [ ] Kill switch firing
- [ ] Upload to YouTube or Loom
- [ ] Add link to README

### 7.4 Deploy Website to Vercel

- [ ] Install Vercel CLI
  ```bash
  npm install -g vercel
  ```
- [ ] Deploy
  ```bash
  cd website
  vercel
  ```
- [ ] Follow prompts (link to Vercel account)
- [ ] Add environment variables in Vercel dashboard:
  - [ ] RESEND_API_KEY
  - [ ] STRIPE_SECRET_KEY
  - [ ] NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
- [ ] Deploy to production
  ```bash
  vercel --prod
  ```
- [ ] Buy domain (namecheap.com) — aegistrace.dev or similar (~$10/year)
- [ ] Add custom domain in Vercel dashboard
- [ ] Test live site with real email signup

### 7.5 Push All Code to GitHub

- [ ] Final commit
  ```bash
  cd ~/Desktop/aegistrace
  git add .
  git commit -m "feat: complete v0.1.0 — SDK, engine, dashboard, website"
  git push
  ```
- [ ] Add GitHub repository description: "Local AI agent observability and audit SDK"
- [ ] Add topics: `ai`, `langchain`, `observability`, `python`, `local-ai`, `audit`
- [ ] Add website link to GitHub repo
- [ ] Make sure README renders correctly on GitHub

---

## PHASE 8 — Launch Day
*Go public. Talk to every single person who responds.*

### 8.1 Hacker News Post

- [ ] Create account at news.ycombinator.com (if needed)
- [ ] Write "Show HN" post:
  - Title: "Show HN: AegisTrace – Local audit trail for AI agents (no cloud)"
  - Body: 2–3 paragraphs — the problem, your solution, what you built
  - Include GitHub link + demo video link
- [ ] Post between 9am–12pm EST on a Tuesday or Wednesday (highest traffic)
- [ ] Stay at your computer for the first 2 hours
- [ ] Reply to every single comment within 10 minutes

### 8.2 Reddit Posts

- [ ] Post to r/LangChain:
  - Title: "I built a local audit trail for LangChain agents — shows exactly why your agent made each decision"
  - Include code snippet showing @tracer.watch
- [ ] Post to r/LocalLLaMA:
  - Emphasize: fully local, no cloud, no token costs
- [ ] Post to r/MachineLearning:
  - Technical angle: how the anomaly detection works
- [ ] Post to r/programming:
  - Developer tool angle
- [ ] Reply to all comments same day

### 8.3 Twitter/X Thread

- [ ] Write 5-tweet thread:
  - Tweet 1: The problem (AI agents with no audit trail)
  - Tweet 2: What AegisTrace does (with demo GIF)
  - Tweet 3: How simple the integration is (code screenshot)
  - Tweet 4: The key insight (100% local, big tech can't do this)
  - Tweet 5: Call to action (GitHub link + waitlist)
- [ ] Post thread
- [ ] Reply to everyone who engages

### 8.4 Community Posts

- [ ] LangChain Discord server
- [ ] AutoGen Discord server
- [ ] AI Engineers Discord
- [ ] Product Hunt — submit for tomorrow's launch
- [ ] Dev.to — write technical article about the project
- [ ] LinkedIn — professional post about the problem + solution

### 8.5 Direct Outreach (Most Important)

- [ ] Find 20 AI dev agencies on LinkedIn
- [ ] Find 20 fintech startups using LangChain on Twitter
- [ ] Send 40 personalized messages:
  - "I saw you're building [X] with LangChain. I just launched a tool that gives you a full audit trail for your agents — running 100% locally. Would love your feedback."
- [ ] Reply to everyone who responds
- [ ] Offer free setup call to first 10 responders

---

## PHASE 9 — Post-Launch Iteration
*Fix what's broken. Add what people ask for.*

### 9.1 Week 1 Post-Launch

- [ ] Check GitHub issues every morning
- [ ] Fix any installation bugs (highest priority)
- [ ] Fix any crash bugs (second priority)
- [ ] Thank everyone who stars the repo
- [ ] Interview 5 users on a Zoom call — ask: "What would make you pay for this?"
- [ ] Document all feedback in a notion page or text file

### 9.2 Week 2–4 Post-Launch

- [ ] Build AutoGen interceptor based on user feedback
- [ ] Build CrewAI interceptor
- [ ] Improve anomaly detection rules based on real user traces
- [ ] Add email alert when anomaly triggered
- [ ] Add Slack webhook notification
- [ ] Release v0.2.0 on PyPI
- [ ] Write blog post: "How we detect prompt injection in AI agents"

### 9.3 Ongoing — Every Week

- [ ] Check PyPI download stats
- [ ] Check GitHub star count
- [ ] Reply to all GitHub issues within 24 hours
- [ ] Post one piece of content (tweet, blog post, Reddit comment)
- [ ] Reach out to 5 new potential customers
- [ ] Update changelog

---

## QUICK REFERENCE — Start Any Session

When you sit down to work, run these first:

```bash
# Check all services are running
redis-cli ping                         # → PONG
curl http://localhost:8000/health      # → {"status": "running"}

# Start what's not running
cd engine && source .venv/bin/activate && uvicorn app.main:app --reload --port 8000 &
cd dashboard && npm run dev &
cd website && npm run dev &
```

---

## Status Tracker

| Phase | Status | Completion |
|---|---|---|
| Phase 0 — Machine Setup | Not started | 0% |
| Phase 1 — Project Foundation | Not started | 0% |
| Phase 2 — SDK | Not started | 0% |
| Phase 3 — Engine | Not started | 0% |
| Phase 4 — Dashboard | Not started | 0% |
| Phase 5 — Website | Not started | 0% |
| Phase 6 — Stripe | Not started | 0% |
| Phase 7 — Launch Prep | Not started | 0% |
| Phase 8 — Launch Day | Not started | 0% |
| Phase 9 — Iteration | Not started | 0% |

---

*Update this file as you complete tasks. Everything on this list happens on the MacBook M4 Air.*