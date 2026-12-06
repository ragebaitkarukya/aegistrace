import type { Metadata } from "next"
import { PageHeader, pageMain } from "@/components/site/page-header"
import { RevealText } from "@/components/motion/reveal-text"
import { FlowButton } from "@/components/ui/flow-button"

export const metadata: Metadata = {
    title: "Features",
    description: "What AegisTrace records, how it scores a run, and what happens when an agent crosses the line.",
}

const GROUPS = [
    {
        title: "Recording",
        items: [
            ["Full trace per run", "The prompt, each reasoning step, every tool call, file access and network call, the output and any error, in order, with timings.", "sdk/aegistrace/tracer.py"],
            ["Sync, async and LangChain", "One decorator for plain functions, one for coroutines, and a callback handler for LangChain agents.", "sdk/aegistrace/interceptors.py"],
            ["Fails open", "If the engine is down the agent keeps running. The kill check gives up after one second.", "sdk/aegistrace/transport.py"],
        ],
    },
    {
        title: "Scoring",
        items: [
            ["Nine rules", "Shell commands, prompt injection, credential files, a database read followed by an outbound call, and five more. Each adds a fixed weight.", "engine/app/services/anomaly.py"],
            ["Optional model", "Fine-tune DistilBERT on generated data, export it to ONNX, and the engine scores with it, falling back to the rules.", "anomaly_model/"],
            ["Alerts with reasons", "Every run above 0.3 gets an alert that lists which rules matched and on what.", "engine/app/api/alerts.py"],
        ],
    },
    {
        title: "Control",
        items: [
            ["Kill list", "An agent that crosses 0.8 is blocked: its next call raises before your code runs.", "engine/app/services/kill_switch.py"],
            ["Kill and revive by hand", "From the dashboard's Agents view or with one HTTP call.", "dashboard/src/views/Agents.tsx"],
            ["Compliance PDFs", "Every trace, alert and kill for a date range, SOC 2 or GDPR style, with a SHA-256 integrity hash.", "engine/app/api/reports.py"],
        ],
    },
]

export default function FeaturesPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Features" title="Record every run. Score it. Stop the agent that goes wrong.">
                <p>Each item below names the file it lives in, so you can check the claim against the code.</p>
            </PageHeader>

            {GROUPS.map((g) => (
                <section key={g.title} aria-labelledby={`f-${g.title}`} className="border-t border-[var(--line)]">
                    <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-20 lg:grid-cols-12 lg:gap-6">
                        <RevealText id={`f-${g.title}`} className="text-[28px] font-medium tracking-[-0.03em] lg:col-span-3">{g.title}</RevealText>
                        <ul className="lg:col-span-8 lg:col-start-5">
                            {g.items.map(([name, body, where]) => (
                                <li key={name} className="grid gap-2 border-b border-[var(--line)] py-6 first:pt-0 last:border-b-0 sm:grid-cols-[1fr_auto] sm:gap-8">
                                    <div>
                                        <h3 className="text-[17px] font-medium">{name}</h3>
                                        <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[var(--muted)]">{body}</p>
                                    </div>
                                    <p className="font-mono text-[12px] text-[var(--muted)] sm:pt-1 sm:text-right">{where}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            ))}

            <section className="border-t border-[var(--line)] bg-[var(--stone-2)]">
                <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 py-20 sm:flex-row sm:items-center">
                    <p className="text-[24px] font-medium tracking-[-0.02em]">Running in about five minutes.</p>
                    <FlowButton href="/docs#quick-start" variant="solid" color="var(--blue)">Open the quick start</FlowButton>
                </div>
            </section>
        </main>
    )
}
