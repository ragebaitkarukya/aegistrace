import type { Metadata } from "next"
import { PageHeader, pageMain } from "@/components/site/page-header"

export const metadata: Metadata = {
    title: "About",
    description: "Why AegisTrace exists and how it is built.",
}

export default function AboutPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="About" title="Why an agent needs a flight recorder">
                <p>An agent with tools can read a database and post to a URL in the same minute. When that happens you want to know exactly what it saw, what it decided and what it did, and you want it to stop before it does it again.</p>
            </PageHeader>
            <section className="mx-auto max-w-[1200px] px-6 pb-32">
                <div className="docs-prose max-w-[68ch] text-[var(--ink)]">
                    <p>Most observability tools for LLM apps send your prompts and outputs to someone else&apos;s servers. For agents that touch customer data that is often the one thing you can&apos;t do. AegisTrace keeps the whole record on the machine the agent runs on: a SQLite file, an engine on localhost, and a dashboard that reads from it.</p>
                    <p>It started in March 2026 as an independent project by Manas Dhanawat. The SDK, the engine, the dashboard and the scoring rules came first, over three days, followed by the DistilBERT model and the compliance reports. The pre-run kill check and the test suite came after.</p>
                    <h3>How it&apos;s built</h3>
                    <ul>
                        <li>Python SDK on httpx and Pydantic, with a LangChain callback.</li>
                        <li>FastAPI engine with SQLAlchemy and SQLite, pushing events over WebSocket.</li>
                        <li>React dashboard built with Vite and TanStack Query.</li>
                        <li>An optional DistilBERT classifier exported to ONNX.</li>
                        <li>This site: Next.js, GSAP, Lenis, and line drawings made with Hairline.</li>
                    </ul>
                    <h3>What&apos;s next</h3>
                    <p>Persisting the kill list across restarts, authentication on the engine API, and a hosted Pro version for teams. The <a href="/changelog" className="underline decoration-[var(--ink)]/25 underline-offset-4 hover:decoration-[var(--ink)]">changelog</a> records what has shipped.</p>
                </div>
            </section>
        </main>
    )
}
