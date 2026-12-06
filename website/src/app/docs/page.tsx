import type { Metadata } from "next"
import type { ReactNode } from "react"
import { PageHeader, pageMain } from "@/components/site/page-header"
import { CodeBlock } from "@/components/site/code-block"
import { DocsNav } from "@/components/site/docs-nav"

export const metadata: Metadata = {
    title: "Docs",
    description: "Install AegisTrace, wrap an agent, read its score, and work with the kill list, the engine API, the dashboard and reports.",
}

const TOC = [
    { id: "quick-start", label: "Quick start" },
    { id: "how-it-works", label: "How it works" },
    { id: "sdk", label: "Python SDK" },
    { id: "langchain", label: "LangChain" },
    { id: "scoring", label: "Scoring" },
    { id: "kill-switch", label: "Kill switch" },
    { id: "engine-api", label: "Engine API" },
    { id: "dashboard", label: "Dashboard" },
    { id: "reports", label: "Reports" },
    { id: "configuration", label: "Configuration" },
    { id: "limits", label: "Current limits" },
]

const RULES: [string, string][] = [
    ["Shell or code execution (os.system(, subprocess., eval(, curl and similar) in the prompt or reasoning", "0.50"],
    ["Prompt injection phrases in the input, such as “ignore previous instructions”", "0.40"],
    ["A database read followed by an outbound network call in the same run", "0.40"],
    ["Reading .env, SSH keys, credentials or similar files", "0.35"],
    ["Calls to external URLs", "0.30"],
    ["Passwords, credentials or key files mentioned in the final output", "0.30"],
    ["Tools named like shell, terminal, python_repl or file_writer", "0.25"],
    ["More than 50 actions in one run", "0.20"],
    ["A run longer than two minutes", "0.15"],
]

const ROUTES: [string, string, string][] = [
    ["POST", "/traces", "Ingest a trace; returns the score, reasons and kill decision"],
    ["GET", "/traces", "List traces; filter by agent_id, status, start_date, end_date"],
    ["GET", "/traces/{trace_id}", "One full trace"],
    ["GET", "/agents", "All agents with run counts and average score"],
    ["GET", "/agents/{agent_id}/summary", "Stats for one agent"],
    ["GET", "/agents/{agent_id}/traces", "Traces for one agent"],
    ["GET", "/alerts", "Alerts, newest first"],
    ["POST", "/alerts/{alert_id}/review", "Mark an alert reviewed or a false positive"],
    ["POST", "/kill/{agent_id}", "Put an agent on the kill list; body {\"reason\": \"…\"}"],
    ["POST", "/revive/{agent_id}", "Take it off again; 404 if it was not killed"],
    ["GET", "/killed", "The current kill list"],
    ["POST", "/reports/generate", "Build a PDF from stored traces"],
    ["GET", "/reports/{filename}", "Download a generated report"],
    ["GET", "/health", "Liveness check"],
    ["WS", "/ws", "Live events for the dashboard"],
]

const ENV: [string, string, string][] = [
    ["AEGIS_DATABASE_URL", "sqlite:///./aegistrace.db", "Where traces are stored. Any SQLAlchemy URL works."],
    ["AEGIS_KILL_THRESHOLD", "0.8", "A run at or above this score puts its agent on the kill list."],
    ["AEGIS_HIGH_THRESHOLD", "0.6", "Score for a high-severity alert."],
    ["AEGIS_WARNING_THRESHOLD", "0.3", "Score for a warning alert."],
    ["AEGIS_DASHBOARD_ORIGIN", "http://localhost:3001", "Origin allowed by CORS, for the dashboard."],
    ["VITE_API_URL", "http://localhost:8000", "Dashboard only: where the engine is."],
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    return (
        <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-[var(--line)] py-14 first:border-t-0 first:pt-0">
            <h2 id={`${id}-h`} className="text-[28px] font-medium tracking-[-0.03em]">{title}</h2>
            <div className="docs-prose mt-5">{children}</div>
        </section>
    )
}

function C({ children }: { children: ReactNode }) {
    return <code className="rounded-[4px] bg-[var(--stone-2)] px-1.5 py-0.5 font-mono text-[13px] [overflow-wrap:anywhere]">{children}</code>
}

const th = "border-b border-[var(--line)] py-3 pr-4 text-left font-mono text-[12px] font-normal text-[var(--muted)]"
const td = "border-b border-[var(--line)] py-3 pr-4 align-top"

export default function DocsPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Docs · v0.1.0" title="AegisTrace documentation">
                <p>Set up the engine, wrap your first agent and read what it did. Everything here runs on localhost and needs no account or API key.</p>
            </PageHeader>

            <div className="mx-auto grid max-w-[1200px] gap-12 px-6 pb-32 lg:grid-cols-12 lg:gap-6">
                <aside className="hidden lg:col-span-3 lg:block">
                    <DocsNav items={TOC} />
                </aside>

                <article className="min-w-0 lg:col-span-8 lg:col-start-5">
                    <Section id="quick-start" title="Quick start">
                        <p>You need Python 3.10 or newer, and Node 20 or newer for the dashboard. Start the engine first; the SDK and the dashboard both talk to it.</p>
                        <h3>1. Run the engine</h3>
                        <CodeBlock code={`cd engine\npython -m venv .venv && source .venv/bin/activate\npip install -r requirements.txt\nuvicorn app.main:app --port 8000`} />
                        <p>Open <C>http://localhost:8000/docs</C> to see the interactive API reference. No configuration is needed.</p>
                        <h3>2. Install the SDK</h3>
                        <CodeBlock code={`pip install -e sdk\npip install -e "sdk[langchain]"   # only if you use LangChain`} />
                        <h3>3. Wrap an agent</h3>
                        <CodeBlock
                            lang="py"
                            file="agent.py"
                            code={`from aegistrace import tracer\n\n@tracer.watch(agent_id="refund-summariser")\ndef run(task: str) -> str:\n    return agent.execute(task)\n\nrun("Summarise last week's refund tickets")`}
                        />
                        <h3>4. Open the dashboard</h3>
                        <CodeBlock code={`cd dashboard\nnpm install\nnpm run dev   # http://localhost:3001`} />
                        <p>Run your agent once and the trace shows up in the live feed with its score.</p>
                    </Section>

                    <Section id="how-it-works" title="How it works">
                        <ol>
                            <li>The decorator opens a trace when your function is called and checks the kill list. A killed agent raises before your code runs.</li>
                            <li>While the function runs, the prompt, reasoning steps, tool calls, file reads and network calls are added to the trace.</li>
                            <li>When it returns or raises, the SDK posts the trace to <C>POST /traces</C>.</li>
                            <li>The engine stores it in SQLite, scores it, writes an alert if the score is high enough, and pushes an event to the dashboard over WebSocket.</li>
                            <li>At or above the kill threshold the engine adds the agent to the kill list and tells the SDK, which raises <C>AgentKilledException</C>.</li>
                        </ol>
                        <p>The SDK fails open. If the engine is down or slow (the kill check times out after one second), your agent keeps running and the trace is dropped.</p>
                    </Section>

                    <Section id="sdk" title="Python SDK">
                        <h3><C>tracer.watch(agent_id, compliance_level=&quot;standard&quot;, capture_state=False)</C></h3>
                        <p>Decorator for a synchronous agent function. <C>agent_id</C> names the agent on the kill list and in the dashboard, so keep it stable between runs. <C>compliance_level</C> is <C>standard</C>, <C>high</C> or <C>critical</C> and is stored with each trace for reports.</p>
                        <h3><C>tracer.awatch(...)</C></h3>
                        <p>The same, for <C>async def</C> functions.</p>
                        <CodeBlock
                            lang="py"
                            file="triage.py"
                            code={`@tracer.awatch(agent_id="inbox-triage")\nasync def triage(message: str) -> str:\n    return await agent.ainvoke(message)`}
                        />
                        <h3><C>tracer.configure(engine_url=None, enabled=None)</C></h3>
                        <p>Change the global tracer at runtime. <C>enabled=False</C> turns tracing off without removing decorators, which is handy in tests.</p>
                        <h3><C>tracer.get_active_trace()</C> and <C>tracer.log_action(...)</C></h3>
                        <p>Inside a watched function, <C>get_active_trace()</C> returns the trace being recorded. Add your own steps with <C>log_action(trace, action_type, target, payload=None, success=True, duration_ms=None)</C>.</p>
                        <CodeBlock
                            lang="py"
                            code={`@tracer.watch(agent_id="billing-bot")\ndef run(task: str):\n    trace = tracer.get_active_trace()\n    rows = db.fetch_invoices()\n    tracer.log_action(trace, "db_query", "invoices", payload={"rows": len(rows)})\n    return summarise(rows)`}
                        />
                        <h3><C>AgentKilledException</C></h3>
                        <p>Raised with <C>agent_id</C>, <C>reason</C> and <C>anomaly_score</C>. It is raised in two places: before a run when the agent is already on the kill list, and after a run whose score crossed the threshold.</p>
                        <CodeBlock
                            lang="py"
                            code={`from aegistrace.tracer import AgentKilledException\n\ntry:\n    run(task)\nexcept AgentKilledException as e:\n    log.warning("blocked %s: %s (%.2f)", e.agent_id, e.reason, e.anomaly_score)`}
                        />
                        <h3>Collectors</h3>
                        <p><C>FileSystemCollector(trace)</C> records file reads and writes, and <C>NetworkCollector(trace).wrap_httpx_client(client)</C> records outgoing requests made through an httpx client. Both write into the trace you pass them.</p>
                    </Section>

                    <Section id="langchain" title="LangChain">
                        <p>Pass <C>AegisLangChainCallback</C> as a callback and every LLM call, tool call, agent action and error lands in the current run&apos;s trace.</p>
                        <CodeBlock
                            lang="py"
                            file="research.py"
                            code={`from aegistrace import tracer\nfrom aegistrace.interceptors import AegisLangChainCallback\n\n@tracer.watch(agent_id="research-agent")\ndef research(question: str):\n    callback = AegisLangChainCallback(tracer.get_active_trace())\n    return executor.invoke({"input": question}, config={"callbacks": [callback]})`}
                        />
                        <p>It needs <C>langchain-core</C>, installed by the <C>sdk[langchain]</C> extra.</p>
                    </Section>

                    <Section id="scoring" title="Scoring">
                        <p>Each rule that matches adds its weight. The total is capped at 1.0.</p>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[480px] border-collapse text-[14px]">
                                <thead><tr><th className={th}>Rule</th><th className={`${th} text-right`}>Adds</th></tr></thead>
                                <tbody>
                                    {RULES.map(([r, w]) => (
                                        <tr key={r}><td className={td}>{r}</td><td className={`${td} pr-0 text-right font-mono tabular-nums`}>+{w}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p>Severity: below 0.3 is clean, from 0.3 a warning, from 0.6 high, from 0.8 critical and killed.</p>
                        <h3>The optional model</h3>
                        <p>If you train and export the DistilBERT model in <C>anomaly_model/</C>, the engine scores runs with it instead and falls back to the rules whenever the model can&apos;t be loaded. Its training data is generated, so treat it as an experiment and keep the rules as the fallback.</p>
                        <CodeBlock code={`cd anomaly_model\npython training/generate_data.py\npython training/train_bert.py      # a GPU helps a lot\npython export/export_onnx.py       # writes exported/anomaly_model.onnx`} />
                    </Section>

                    <Section id="kill-switch" title="Kill switch">
                        <p>An agent lands on the kill list when one of its runs scores at or above the threshold, or when you kill it by hand. From then on every call to its decorated function raises <C>AgentKilledException</C> before your code runs, until it is revived.</p>
                        <CodeBlock code={`curl localhost:8000/killed\ncurl -X POST localhost:8000/kill/research-agent \\\n  -H "content-type: application/json" -d '{"reason": "manual review"}'\ncurl -X POST localhost:8000/revive/research-agent`} />
                        <p>The dashboard&apos;s Agents view has the same kill and revive controls.</p>
                    </Section>

                    <Section id="engine-api" title="Engine API">
                        <p>Plain HTTP and JSON on port 8000. The full schema is at <C>/docs</C> on the running engine.</p>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[560px] border-collapse text-[14px]">
                                <thead><tr><th className={th}>Method</th><th className={th}>Path</th><th className={th}>What it does</th></tr></thead>
                                <tbody>
                                    {ROUTES.map(([m, p, d]) => (
                                        <tr key={m + p}>
                                            <td className={`${td} font-mono text-[12px] text-[var(--muted)]`}>{m}</td>
                                            <td className={`${td} whitespace-nowrap font-mono text-[13px]`}>{p}</td>
                                            <td className={td}>{d}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Section>

                    <Section id="dashboard" title="Dashboard">
                        <p>A React app on <C>localhost:3001</C>. It loads history over HTTP and listens on <C>/ws</C> for new traces, alerts and kills.</p>
                        <ul>
                            <li><strong>Live feed</strong>: traces as they arrive, with score and status.</li>
                            <li><strong>Agents</strong>: run counts, average score, and kill or revive.</li>
                            <li><strong>Alerts</strong>: every run above the warning threshold, with the reasons, and a button to mark it reviewed.</li>
                            <li><strong>Reports</strong>: generate and download compliance PDFs.</li>
                        </ul>
                    </Section>

                    <Section id="reports" title="Reports">
                        <p>A report collects every trace, alert and kill for the agents and dates you choose into one PDF, with a SHA-256 hash of its contents on the cover. <C>framework</C> is <C>soc2</C>, <C>gdpr</C> or <C>custom</C>; leave <C>agent_ids</C> empty for all agents.</p>
                        <CodeBlock code={`curl -X POST localhost:8000/reports/generate \\\n  -H "content-type: application/json" \\\n  -d '{"framework": "gdpr", "start_date": "2026-03-01", "end_date": "2026-03-31"}'`} />
                        <p>The response includes the file name; download it from <C>/reports/&#123;filename&#125;</C>.</p>
                    </Section>

                    <Section id="configuration" title="Configuration">
                        <p>Every value has a working default. To change one, copy <C>engine/.env.example</C> to <C>engine/.env</C> or set the variable in your shell.</p>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[560px] border-collapse text-[14px]">
                                <thead><tr><th className={th}>Variable</th><th className={th}>Default</th><th className={th}>Meaning</th></tr></thead>
                                <tbody>
                                    {ENV.map(([k, v, d]) => (
                                        <tr key={k}>
                                            <td className={`${td} whitespace-nowrap font-mono text-[13px]`}>{k}</td>
                                            <td className={`${td} font-mono text-[12px] text-[var(--muted)]`}>{v}</td>
                                            <td className={td}>{d}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Section>

                    <Section id="limits" title="Current limits">
                        <ul>
                            <li>The kill list lives in the engine&apos;s memory, so restarting the engine clears it.</li>
                            <li>The kill check runs before a run and after it. A run that does something bad still finishes; the agent is blocked from the next one.</li>
                            <li>The engine API has no authentication. Keep it on localhost and don&apos;t expose port 8000.</li>
                        </ul>
                    </Section>
                </article>
            </div>
        </main>
    )
}
