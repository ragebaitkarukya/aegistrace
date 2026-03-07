<div align="center">

# 🛡️ AegisTrace

### The Local-First Security Firewall & Flight Recorder for AI Agents

**Know exactly what your AI agent did. Why it did it. And stop it before it breaks things.**

[![PyPI version](https://img.shields.io/badge/pypi-v0.1.0-blue)](https://pypi.org/project/aegistrace/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)

[Website](https://aegistrace.dev) · [Docs](https://aegistrace.dev/docs) · [GitHub](https://github.com/sad-bilota/aegistrace)

---

</div>

## 🚨 The Problem

You are building an autonomous AI Agent using LangChain, CrewAI, or AutoGen. You give it tools to query your database, read your local files, and make external API calls. 

But **AI agents are unpredictable black boxes.**
- What happens if the agent gets confused and drops a database table?
- What happens if a malicious user uses **Prompt Injection** to make your agent exfiltrate sensitive `.env` files?
- If something breaks, how do you debug a reasoning chain that vanished into the void?

## 🛡️ The Solution: AegisTrace

**AegisTrace is a passive flight data recorder and runtime security firewall.** 

With exactly **two lines of code**, AegisTrace silently wraps your AI agent. It captures every thought, action, and tool invocation. It scores these actions in real-time using a hybrid Machine Learning & Rule-Based engine to detect anomalies, prompt injections, and data exfiltration.

Best of all? **It is 100% Local and Zero-Cloud.** Your sensitive agent data never leaves your VPC.

---

## 🚀 Quick Start

1. **Install the SDK**
```bash
pip install aegistrace
```

2. **Wrap your Agent (2 lines of code)**
```python
from aegistrace import tracer

@tracer.watch(agent_id="production_agent_01")
def run_autonomous_agent(task: str):
    # Your existing agent code — absolutely nothing changes
    return agent.execute(task)
```

**That's it.** Your agent is now being recorded, scored, and protected.

---

## ✨ Why Choose AegisTrace? (Our Philosophy)

We built AegisTrace for enterprise security teams and paranoid developers. 

1. 🔒 **Zero Cloud. Zero Telemetry.** \
   You are building agents that touch your private databases and source code. Do not send that data to a third-party SaaS dashboard. AegisTrace runs the Engine, Dashboard, and ML Model **entirely on your local machine or VPC**. 

2. 🛡️ **Passive Monitoring (Fail-Safe)** \
   AegisTrace sends telemetry to our local engine *asynchronously*. If our engine crashes or lags, your AI agent keeps running perfectly fine. **We will never take down your production app.**

3. 🛑 **Manual Kill Switch** \
   We don't automatically break your workflows. If our ML model flags an agent with a "Critical" anomaly score, it generates an alert. A human operator reviews the exact reasoning chain on the dashboard and clicks the **"Kill Agent"** button.

4. 🧠 **Hybrid ML Detectors** \
   We use a highly optimized, local **INT8 ONNX DistilBERT** model fine-tuned on tens of thousands of real-world adversarial agent traces to catch subtle prompt injections. If the ML model is unsure, we fall back to robust, deterministic rules.

5. 📄 **One-Click Compliance Audits** \
   Regulators and insurers demand proof of AI governance. AegisTrace generates cryptographically hashed SOC2 & GDPR PDF reports proving exactly what your agents did and didn't do.

---

## 🥊 How We Differ from the Competition

The market is flooded with "LLM Observability" tools (like Langfuse, Phoenix, or OpenLLMetry). 

**They are built for Chatbots. We are built for Autonomous Agents.**
- They show you token costs and string latency. We show you **Reasoning Chains** and **Tool Invocations**.
- They are simple logging pipelines. We are a **Security Firewall** with active ML anomaly scoring and manual Kill Switches.
- They require complex Docker stacks, PostgreSQL, and OpenTelemetry collectors. We require `pip install aegistrace`.

---

## 🔮 The Vision (v2 Roadmap)

This is just V1. Our vision is to become the ultimate command-center for Agentic security. Coming in v2:

* ⏪ **Interactive Time Travel Debugging:** If an agent fails on Step 4, click "Replay from Step 3" in the dashboard, modify its memory state, and watch what it does differently.
* 🍯 **Auto-Remediation Honeypots (The Aegis Shield):** If an agent tries to execute `rm -rf`, AegisTrace intercepts the tool call, blocks the execution, but tells the agent "Success" to see what malicious step it tries next.
* 🕸️ **Agent Graph Visualization:** Real-time visual nodes showing exactly how multi-agent swarms (CrewAI/AutoGen) are communicating and passing context.
* ⚖️ **Local Llama-3 Ensembling:** Using local 8B parameter models as "LLM-as-a-Judge" to deeply analyze complex adversarial behavior.

---

## 💻 Running the Full Stack Locally

To view the Dashboard and run the Anomaly Engine:

```bash
# 1. Clone the repo
git clone https://github.com/sad-bilota/aegistrace.git
cd aegistrace

# 2. Start the FastAPI Engine
cd engine && source .venv/bin/activate
uvicorn app.main:app --port 8000

# 3. Start the React Dashboard (in a new terminal)
cd dashboard && npm run dev
# Go to http://localhost:3000
```

---

## 💼 Pricing & Tiers

AegisTrace operates on a simple licensing model. The core SDK and basic observability is open and free.

| | **Free / Community** | **Pro** ($49/mo) | **Business** ($299/mo) |
|---|---|---|---|
| **Traces** | 1,000 / month | Unlimited | Unlimited |
| **Data Retention** | 7 Days | 90 Days | 365 Days |
| **Max Agents** | 5 | 25 | Unlimited |
| **Anomaly Scoring** | Rule-Based Only | **Full ONNX ML Model** | **Full ONNX ML Model** |
| **Kill Switch** | ❌ | ✅ | ✅ |
| **Compliance PDFs** | ❌ | ✅ | ✅ |

*(To activate Pro/Business features, purchase a local, offline-verifiable License Key at [aegistrace.dev](https://aegistrace.dev))*

---

<div align="center">

**Built for AI engineers who care about control.**

[Get Started Free](https://aegistrace.dev) · [Join Waitlist](https://aegistrace.dev/waitlist)

</div>
