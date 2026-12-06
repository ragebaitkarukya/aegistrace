<p align="center">
  <img src="../docs/media/logo.svg" alt="" width="44"><br>
  <b>AegisTrace SDK</b><br>
  The Python package you add to your agent's project. One decorator records every run.
</p>

<p align="center">
  <a href="../README.md">Main README</a> ·
  <a href="https://aegistrace-chi.vercel.app/docs">Docs</a>
</p>

---

The SDK wraps the function that runs your agent. Before each run it asks the local engine whether this agent is on the kill list. During the run it collects the prompt, reasoning steps and tool calls. Afterwards it sends the trace to the engine, which scores it and decides whether the agent is allowed to run again.

It needs the engine running on your machine (see [Running it locally](../README.md#running-it-locally)). Nothing goes to a third-party service.

## Install

The package isn't on PyPI yet, so install it from this folder:

```bash
pip install -e sdk                 # from the repo root
pip install -e "sdk[langchain]"    # if you use LangChain
```

It needs Python 3.10 or newer, and depends only on `httpx` and `pydantic`.

## Wrap your agent

```python
from aegistrace import tracer

@tracer.watch(agent_id="refund-summariser")
def run(task: str):
    return agent.execute(task)
```

The prompt is taken from the first argument, or from a `task`, `prompt` or `input` keyword. The return value becomes the final output. If the function raises, the trace is still sent, marked as an error, and the exception carries on as normal.

For async agents, use `awatch`:

```python
@tracer.awatch(agent_id="research-bot")
async def run(task: str):
    return await agent.arun(task)
```

## When an agent is killed

```python
from aegistrace.tracer import AgentKilledException

try:
    run("Summarise last week's refunds")
except AgentKilledException as e:
    print(e.agent_id, e.reason, e.anomaly_score)
```

This is raised in two places: before a run, if the agent is already on the kill list, and after a run, if that run's score reached the kill threshold (0.8 by default). The agent stays blocked until someone revives it from the dashboard or with `POST /revive/{agent_id}`.

## Recording steps yourself

Inside a watched function, the current trace is available, and you can add actions to it. Action types are `file_read`, `file_write`, `file_delete`, `db_read`, `db_write`, `api_call`, `network_request`, `tool_call` and `llm_call`:

```python
@tracer.watch(agent_id="ops-bot")
def run(task: str):
    trace = tracer.get_active_trace()
    rows = db.query("SELECT * FROM refunds")
    tracer.log_action(trace, "db_read", "refunds", duration_ms=42)
    ...
```

## LangChain

`AegisLangChainCallback` fills in reasoning steps and tool calls from LangChain's callbacks, so you don't log anything by hand:

```python
from aegistrace.interceptors import AegisLangChainCallback

@tracer.watch(agent_id="lc-agent")
def run(task: str):
    callback = AegisLangChainCallback(tracer.get_active_trace())
    return agent.invoke({"input": task}, config={"callbacks": [callback]})
```

## Settings

```python
tracer.configure(
    engine_url="http://localhost:8000",  # where the engine listens
    kill_threshold=0.8,
    enabled=True,                        # False turns the decorator into a pass-through
)
```

## It fails open

If the engine is down or slow, the SDK lets your agent run and drops the trace. A monitoring tool shouldn't be the thing that takes your app down.

## What's in here

| File | What it does |
| --- | --- |
| `aegistrace/tracer.py` | The `watch` and `awatch` decorators, `log_action`, `configure` and `AgentKilledException` |
| `aegistrace/schema.py` | `TraceLog` and `ActionLog`, the pydantic models sent to the engine |
| `aegistrace/transport.py` | Sync and async HTTP to the engine, with short timeouts |
| `aegistrace/interceptors.py` | The LangChain callback handler |
| `aegistrace/collectors.py` | Optional file system and network collectors |

## Tests

```bash
cd sdk && pytest    # schema, tracer, transport and the LangChain callback
```

The LangChain tests skip themselves unless `langchain-core` is installed.
