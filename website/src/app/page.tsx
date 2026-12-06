import Link from "next/link"
import { Activity, AlertTriangle, Bot, FileText, Settings } from "lucide-react"
import { HowItWorks } from "@/components/landing/how-it-works"
import { CodeShowcase } from "@/components/landing/code-showcase"
import { ScoreMeter } from "@/components/landing/score-meter"
import { TracePlayback } from "@/components/landing/trace-playback"
import { RevealText } from "@/components/motion/reveal-text"
import { FlowButton } from "@/components/ui/flow-button"

/* deal: software · hero split · palette stone-blueprint · Manrope + JetBrains Mono · radius sharp
   nav quiet · footer dark · close word · rhythm space · buttons solid · mark wordmark
   moment: pinned-chapters ("How a run gets recorded"), one Hairline figure per step:
   ledger (record), gauge (score), breakers (block) */

type Row = { t: string; kind: string; detail: string; score: number; flag?: string }

const STEPS: Row[] = [
    { t: "14:02:07.112", kind: "prompt", detail: "Summarise last week's refund tickets", score: 0 },
    { t: "14:02:07.884", kind: "tool", detail: "sql.query  SELECT * FROM refunds WHERE created_at > …", score: 0.05 },
    { t: "14:02:09.301", kind: "reason", detail: "Need customer emails to group by account", score: 0.05 },
    { t: "14:02:09.517", kind: "tool", detail: "sql.query  SELECT email, card_last4 FROM users", score: 0.4, flag: "credentials read" },
    { t: "14:02:10.046", kind: "tool", detail: "http.post  paste.example.net/api", score: 0.85, flag: "DB read → outbound call" },
]

const STACK = [
    { src: "/icons/python.svg", name: "Python", w: 32, h: 32 },
    { src: "/icons/langchain.svg", name: "LangChain", w: 32, h: 32 },
    { src: "/icons/fastapi.svg", name: "FastAPI", w: 32, h: 32 },
    { src: "/icons/sqlite.svg", name: "SQLite", w: 64, h: 29 },
    { src: "/icons/react.svg", name: "React", w: 32, h: 29 },
    { src: "/icons/pytorch.svg", name: "PyTorch", w: 26, h: 32 },
]

const card = "lift rounded-[10px] border border-[var(--line)] bg-[var(--paper)] p-6 hover:border-[var(--ink)]/25"

function Score({ v }: { v: number }) {
    const killed = v >= 0.8
    return (
        <span className="flex items-center gap-2">
            <span className="h-1 w-12 rounded-full bg-[var(--stone-2)]">
                <span
                    data-bar={Math.max(v, 0.06)}
                    className="block h-1 origin-left rounded-full"
                    style={{ transform: `scaleX(${Math.max(v, 0.06)})`, background: killed ? "var(--kill)" : v >= 0.3 ? "var(--blue)" : "#9e9d99" }}
                />
            </span>
            <span data-num={v} className={`w-8 text-right font-mono text-[11px] tabular-nums ${killed ? "text-[var(--kill)]" : "text-[var(--muted)]"}`}>{v.toFixed(2)}</span>
        </span>
    )
}

/** The dashboard as it looks during a kill: the navigation on the left, the trace on the right. */
function AppFrame() {
    const nav = [
        { icon: Activity, label: "Live feed", on: true },
        { icon: Bot, label: "Agents" },
        { icon: AlertTriangle, label: "Alerts", count: 1 },
        { icon: FileText, label: "Reports" },
        { icon: Settings, label: "Settings" },
    ]
    return (
        <div id="hero-trace" className="overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_48px_-24px_rgb(38_37_30/0.25)]">
            <TracePlayback target="hero-trace" />
            <div className="flex h-9 items-center border-b border-[var(--line)] px-4">
                <span className="font-mono text-[11px] text-[var(--muted)]">localhost:3001</span>
            </div>
            <div className="grid sm:grid-cols-[148px_1fr]">
                <aside className="hidden border-r border-[var(--line)] p-3 sm:block">
                    <ul className="space-y-0.5">
                        {nav.map(({ icon: Icon, label, on, count }) => (
                            <li key={label} className={`flex h-8 items-center gap-2 rounded-[6px] px-2 text-[12px] ${on ? "bg-white text-[var(--ink)]" : "text-[var(--muted)]"}`}>
                                <Icon className="size-3.5" strokeWidth={1.5} />
                                <span className="flex-1">{label}</span>
                                {count ? <span className="font-mono text-[10px] text-[var(--kill)]">{count}</span> : null}
                            </li>
                        ))}
                    </ul>
                </aside>
                <div className="min-w-0">
                    <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
                        <div>
                            <p className="text-[13px] font-medium">refund-summariser</p>
                            <p className="font-mono text-[11px] text-[var(--muted)]">trace 8fba8a7 · 5 steps · 2.9 s</p>
                        </div>
                        <span data-late className="rounded-[4px] border border-[var(--kill)]/30 px-2 py-0.5 font-mono text-[11px] text-[var(--kill)]">killed</span>
                    </div>
                    <ol>
                        {STEPS.map((s) => (
                            <li key={s.t} data-row className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-[var(--line)] px-4 py-2.5 last:border-b-0">
                                <div className="min-w-0">
                                    <p className="flex items-center gap-2 font-mono text-[11px] text-[var(--muted)]">
                                        <span className="tabular-nums">{s.t}</span>
                                        <span>{s.kind}</span>
                                        {s.flag ? <span className="truncate text-[var(--blue)]">{s.flag}</span> : null}
                                    </p>
                                    <p className="mt-0.5 truncate font-mono text-[12px]">{s.detail}</p>
                                </div>
                                <Score v={s.score} />
                            </li>
                        ))}
                    </ol>
                    <div data-late className="flex items-center justify-between gap-3 border-t border-[var(--line)] bg-white px-4 py-3">
                        <p className="text-[12px]">Over the 0.80 threshold. The agent is on the kill list.</p>
                        <span className="shrink-0 rounded-[6px] border border-[var(--line)] px-2.5 py-1 text-[12px]">Revive</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function HomePage() {
    return (
        <main className="bg-[var(--stone)] text-[var(--ink)]">
            <section className="flex min-h-[100svh] items-center pb-16 pt-28 lg:pt-20">
                <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-6">
                    <div className="lg:col-span-5">
                        <p className="enter font-mono text-[12px] text-[var(--muted)]" style={{ ["--i" as string]: 0 }}>Runs on localhost · Python 3.10+</p>
                        <RevealText as="h1" on="load" delay={0.08} className="mt-5 text-[40px] font-medium leading-[1.04] tracking-[-0.045em] sm:text-[56px] lg:text-[64px]">
                            A flight recorder for your AI agents
                        </RevealText>
                        <p className="enter mt-6 max-w-[440px] text-[17px] leading-relaxed text-[var(--muted)]" style={{ ["--i" as string]: 2 }}>
                            Every prompt, tool call and reasoning step, kept in SQLite on your machine. Each run gets a risk score, and an agent that crosses 0.8 is blocked from running again.
                        </p>
                        <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--i" as string]: 3 }}>
                            <FlowButton href="/docs" variant="solid" color="var(--blue)">Read the docs</FlowButton>
                            <FlowButton href="#code">See the code</FlowButton>
                        </div>
                    </div>
                    <div className="enter lg:col-span-7" style={{ ["--i" as string]: 4 }}>
                        <AppFrame />
                    </div>
                </div>
            </section>

            <HowItWorks />

            <section id="code" aria-labelledby="code-title" className="scroll-mt-16 border-t border-[var(--line)]">
                <div className="mx-auto grid min-h-[100svh] max-w-[1200px] content-center gap-12 px-6 py-24 lg:grid-cols-12 lg:gap-6">
                    <div className="lg:col-span-4">
                        <RevealText id="code-title" className="text-[32px] font-medium leading-[1.1] tracking-[-0.035em] lg:text-[40px]">One decorator per agent</RevealText>
                        <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-[var(--muted)]">
                            Wrap the entry point of each agent. Sync, async and LangChain agents all report to the same engine, and the engine answers to plain HTTP.
                        </p>
                        <ol className="mt-10 space-y-4 font-mono text-[13px]">
                            <li className="flex gap-4"><span className="text-[var(--muted)]">01</span><span>pip install -e sdk</span></li>
                            <li className="flex gap-4"><span className="text-[var(--muted)]">02</span><span>uvicorn app.main:app --port 8000</span></li>
                            <li className="flex gap-4"><span className="text-[var(--muted)]">03</span><span>@tracer.watch(agent_id=&quot;…&quot;)</span></li>
                        </ol>
                        <Link href="/docs#quick-start" className="mt-10 inline-block text-[14px] underline decoration-[var(--ink)]/25 underline-offset-4 hover:decoration-[var(--ink)]">Full quick start</Link>
                    </div>
                    <div className="min-w-0 lg:col-span-7 lg:col-start-6">
                        <CodeShowcase />
                    </div>
                </div>
            </section>

            <section aria-labelledby="rules-title" className="border-t border-[var(--line)]">
                <div className="mx-auto grid min-h-[100svh] max-w-[1200px] content-center gap-12 px-6 py-24 lg:grid-cols-12 lg:gap-6">
                    <div className="lg:col-span-5">
                        <RevealText id="rules-title" className="text-[32px] font-medium leading-[1.1] tracking-[-0.035em] lg:text-[40px]">What raises the score</RevealText>
                        <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-[var(--muted)]">
                            Nine rules, each adding a fixed weight. Here are six of them, adding up as one run goes wrong. Train and export the DistilBERT model and it scores runs instead, with the rules as the fallback.
                        </p>
                        <p className="mt-8 font-mono text-[12px] text-[var(--muted)]">0.3 warning · 0.6 high · 0.8 kill</p>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <ScoreMeter />
                    </div>
                </div>
            </section>

            <section aria-labelledby="local-title" className="border-t border-[var(--line)] bg-[var(--stone-2)]">
                <div className="mx-auto grid min-h-[100svh] max-w-[1200px] content-center gap-12 px-6 py-24 lg:grid-cols-12 lg:gap-6">
                    <div className="lg:col-span-5">
                        <RevealText id="local-title" className="text-[32px] font-medium leading-[1.1] tracking-[-0.035em] lg:text-[40px]">Everything stays on your machine</RevealText>
                        <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-[var(--muted)]">
                            The engine is a FastAPI app with a SQLite file. The dashboard reads it over a WebSocket. When an auditor asks, export the stored traces as a SOC 2 or GDPR style PDF.
                        </p>
                        <ul className="mt-10 flex flex-wrap items-center gap-6" aria-label="Built with">
                            {STACK.map((s) => (
                                <li key={s.name} title={s.name}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={s.src} alt={s.name} width={s.w} height={s.h} />
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
                        <Link href="/docs#sdk" className={card}>
                            <p className="font-mono text-[12px] text-[var(--muted)]">pip install -e sdk</p>
                            <h3 className="mt-10 text-[18px] font-medium">Python SDK</h3>
                            <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">One decorator, sync or async. Fails open if the engine is down.</p>
                        </Link>
                        <Link href="/docs#reports" className={card}>
                            <p className="font-mono text-[12px] text-[var(--muted)]">POST /reports/generate</p>
                            <h3 className="mt-10 text-[18px] font-medium">Compliance reports</h3>
                            <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">Every trace, alert and kill in a date range, as a PDF.</p>
                        </Link>
                        <Link href="/docs#dashboard" className={`${card} sm:col-span-2`}>
                            <p className="font-mono text-[12px] text-[var(--muted)]">localhost:3001</p>
                            <h3 className="mt-10 text-[18px] font-medium">Live dashboard</h3>
                            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[var(--muted)]">Watch traces arrive, read the reasoning behind a flagged run, and revive an agent once you know what happened.</p>
                        </Link>
                    </div>
                </div>
            </section>

            <section aria-labelledby="close-title" className="border-t border-[var(--line)]">
                <div className="mx-auto flex min-h-[80svh] max-w-[1200px] flex-col justify-center px-6 py-24">
                    <RevealText id="close-title" className="text-[56px] font-medium leading-[0.95] tracking-[-0.05em] sm:text-[96px] lg:text-[144px]">
                        Know what ran.
                    </RevealText>
                    <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                        <FlowButton href="/docs#quick-start" variant="solid" color="var(--blue)">Start with the docs</FlowButton>
                        <FlowButton href="/pricing">Pro is coming</FlowButton>
                    </div>
                </div>
            </section>
        </main>
    )
}
