"use client"

import { useRef, useState, type ReactNode } from "react"
import { Check, Copy } from "lucide-react"

/* Every snippet here uses the SDK and engine exactly as they ship: tracer.watch,
   tracer.awatch, tracer.configure, AegisLangChainCallback, and the engine's
   /killed, /kill, /revive and /reports routes. */

type Snippet = { id: string; label: string; file: string; lang: "py" | "sh"; code: string }

export const SNIPPETS: Snippet[] = [
    {
        id: "decorator",
        label: "Decorator",
        file: "agent.py",
        lang: "py",
        code: `from aegistrace import tracer
from aegistrace.tracer import AgentKilledException

@tracer.watch(agent_id="refund-summariser", compliance_level="high")
def run(task: str) -> str:
    return agent.execute(task)

try:
    run("Summarise last week's refund tickets")
except AgentKilledException as e:
    # raised before your code runs once the agent is on the kill list
    print(e.reason, e.anomaly_score)`,
    },
    {
        id: "async",
        label: "Async",
        file: "triage.py",
        lang: "py",
        code: `import asyncio
from aegistrace import tracer

# optional: only needed when the engine is not on localhost:8000
tracer.configure(engine_url="http://localhost:8000")

@tracer.awatch(agent_id="inbox-triage")
async def triage(message: str) -> str:
    return await agent.ainvoke(message)

asyncio.run(triage("Sort today's support inbox"))`,
    },
    {
        id: "langchain",
        label: "LangChain",
        file: "research.py",
        lang: "py",
        code: `from aegistrace import tracer
from aegistrace.interceptors import AegisLangChainCallback

@tracer.watch(agent_id="research-agent")
def research(question: str):
    # every LLM call, tool call and agent step lands in this run's trace
    callback = AegisLangChainCallback(tracer.get_active_trace())
    return executor.invoke({"input": question}, config={"callbacks": [callback]})`,
    },
    {
        id: "engine",
        label: "Engine API",
        file: "terminal",
        lang: "sh",
        code: `# who is blocked right now
curl localhost:8000/killed

# block or unblock an agent by hand
curl -X POST localhost:8000/kill/research-agent \\
  -H "content-type: application/json" -d '{"reason": "manual review"}'
curl -X POST localhost:8000/revive/research-agent

# a SOC 2 style PDF of every stored trace for one agent
curl -X POST localhost:8000/reports/generate \\
  -H "content-type: application/json" \\
  -d '{"framework": "soc2", "agent_ids": ["research-agent"]}'`,
    },
]

const PY_KEYWORDS = /\b(from|import|def|async|await|return|try|except|as|with|for|in|if|else|None|True|False)\b/

/** A small highlighter for the two languages on this page: comments, strings, decorators, keywords, flags. */
export function highlight(code: string, lang: Snippet["lang"]): ReactNode[] {
    const rule =
        lang === "py"
            ? /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|(@[\w.]+)|\b(from|import|def|async|await|return|try|except|as|with|for|in|if|else|None|True|False)\b/g
            : /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|(\s-[\w-]+|\bcurl\b)/g
    const out: ReactNode[] = []
    let last = 0
    let m: RegExpExecArray | null
    let k = 0
    while ((m = rule.exec(code))) {
        if (m.index > last) out.push(code.slice(last, m.index))
        const [text, comment, str, deco] = m
        const cls = comment ? "text-[#8f8d86]" : str ? "text-[#2f7a4f]" : deco ? "text-[var(--blue)]" : PY_KEYWORDS.test(text) && lang === "py" ? "text-[#8a5a1c]" : "text-[var(--blue)]"
        out.push(
            <span key={k++} className={cls}>
                {text}
            </span>,
        )
        last = m.index + text.length
    }
    out.push(code.slice(last))
    return out
}

export function CodeShowcase() {
    const [active, setActive] = useState(0)
    const [copied, setCopied] = useState(false)
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
    const snip = SNIPPETS[active]
    const lines = snip.code.split("\n")

    async function copy() {
        try {
            await navigator.clipboard.writeText(snip.code)
            setCopied(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => setCopied(false), 1600)
        } catch {
            /* clipboard blocked: the code is still selectable */
        }
    }

    function onKey(e: React.KeyboardEvent, i: number) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
        const next = (i + (e.key === "ArrowRight" ? 1 : SNIPPETS.length - 1)) % SNIPPETS.length
        setActive(next)
        document.getElementById(`tab-${SNIPPETS[next].id}`)?.focus()
    }

    return (
        <div className="overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_48px_-24px_rgb(38_37_30/0.25)]">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pl-2 pr-3">
                <div role="tablist" aria-label="Code examples" className="flex overflow-x-auto">
                    {SNIPPETS.map((s, i) => (
                        <button
                            key={s.id}
                            id={`tab-${s.id}`}
                            role="tab"
                            type="button"
                            aria-selected={active === i}
                            aria-controls="code-panel"
                            tabIndex={active === i ? 0 : -1}
                            onClick={() => setActive(i)}
                            onKeyDown={(e) => onKey(e, i)}
                            className={`relative h-11 shrink-0 px-3 text-[13px] transition-colors duration-150 ${active === i ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}
                        >
                            {s.label}
                            <span
                                aria-hidden="true"
                                className={`absolute inset-x-3 bottom-0 h-px origin-left bg-[var(--ink)] transition-transform duration-200 ease-[var(--ease-out)] ${active === i ? "scale-x-100" : "scale-x-0"}`}
                            />
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={copy}
                    className="press inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[6px] border border-[var(--line)] px-2.5 text-[12px] text-[var(--muted)] hover:text-[var(--ink)]"
                    aria-label={copied ? "Copied" : `Copy ${snip.file}`}
                >
                    {copied ? <Check className="size-3.5" strokeWidth={1.5} /> : <Copy className="size-3.5" strokeWidth={1.5} />}
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
            <div id="code-panel" role="tabpanel" aria-labelledby={`tab-${snip.id}`} className="relative">
                <p className="px-5 pt-4 font-mono text-[11px] text-[var(--muted)]">{snip.file}</p>
                <pre key={snip.id} className="code-swap overflow-x-auto px-5 pb-6 pt-3 font-mono text-[13px] leading-[1.75]">
                    <code className="grid">
                        {lines.map((line, n) => (
                            <span key={n} className="grid grid-cols-[2rem_1fr]">
                                <span aria-hidden="true" className="select-none text-right tabular-nums text-[var(--muted)]/50 pr-4">{n + 1}</span>
                                <span className="whitespace-pre">{line ? highlight(line, snip.lang) : " "}</span>
                            </span>
                        ))}
                    </code>
                </pre>
            </div>
        </div>
    )
}
