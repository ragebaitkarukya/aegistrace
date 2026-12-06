import type { Metadata } from "next"
import { PageHeader, pageMain } from "@/components/site/page-header"

export const metadata: Metadata = {
    title: "Changelog",
    description: "What changed in AegisTrace, release by release.",
}

const ENTRIES: { version: string; date: string; items: string[] }[] = [
    {
        version: "Unreleased",
        date: "",
        items: [
            "SDK: a killed agent now raises AgentKilledException before its next run starts, not only after a run ends.",
            "Dashboard: kill and revive buttons on the Agents view.",
            "Engine: report downloads reject anything that isn't a plain file name.",
            "Engine tests share one in-memory database, so they pass in any order.",
            "Website: rebuilt in a light design, with docs, a working contact form and the Pro waitlist. Paid checkout removed until Pro exists.",
        ],
    },
    {
        version: "0.1.2",
        date: "7 March 2026",
        items: [
            "Anomaly model: DistilBERT fine-tuned on 100k generated runs and exported to ONNX with an INT8 copy.",
            "Engine: scores with the model when it is present and falls back to the rules.",
            "Pydantic models across the API, PDF report fixes, end-to-end tests.",
        ],
    },
    {
        version: "0.1.1",
        date: "6 March 2026",
        items: [
            "Engine: scoring returns the reasons behind each score.",
            "Engine: filter traces by start_date and end_date.",
            "Engine: /agents/{agent_id}/traces returns full trace records.",
            "SDK: the active trace is available inside a watched function, for the LangChain callback.",
        ],
    },
    {
        version: "0.1.0",
        date: "5 March 2026",
        items: [
            "First version: Python SDK, FastAPI engine with SQLite, React dashboard, nine scoring rules and the kill list.",
        ],
    },
]

export default function ChangelogPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Changelog" title="What changed" />
            <section className="mx-auto max-w-[1200px] px-6 pb-32">
                <ol className="border-t border-[var(--line)]">
                    {ENTRIES.map((e) => (
                        <li key={e.version} className="grid gap-4 border-b border-[var(--line)] py-10 lg:grid-cols-12 lg:gap-6">
                            <div className="lg:col-span-3">
                                <h2 className="font-mono text-[15px]">{e.version}</h2>
                                {e.date ? <p className="mt-1 text-[14px] text-[var(--muted)]">{e.date}</p> : null}
                            </div>
                            <ul className="docs-prose lg:col-span-8 lg:col-start-5">
                                {e.items.map((i) => (
                                    <li key={i} className="text-[15px]">{i}</li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ol>
            </section>
        </main>
    )
}
