import type { Metadata } from "next"
import { Check } from "lucide-react"
import { PageHeader, pageMain } from "@/components/site/page-header"
import { FlowButton } from "@/components/ui/flow-button"
import { WaitlistForm } from "@/components/site/waitlist-form"

export const metadata: Metadata = {
    title: "Pricing",
    description: "AegisTrace is free to run on your own machine. A hosted Pro plan for teams is coming.",
}

const FREE = [
    "Python SDK with sync, async and LangChain support",
    "Engine with all nine scoring rules and the kill list",
    "Optional DistilBERT model, trained and run locally",
    "Live dashboard over WebSocket",
    "SOC 2 and GDPR style PDF reports",
    "No trace limit: SQLite on your disk",
]

const PRO = [
    "A hosted engine your whole team reports to",
    "Sign-in and a shared dashboard",
    "Kill alerts in Slack and email",
    "A kill list that survives restarts",
    "Longer retention and scheduled reports",
]

const QA = [
    {
        q: "Is the free version a trial?",
        a: "No. It's the whole product as it exists today, and it runs on your machine with no account and no limit on traces.",
    },
    {
        q: "When does Pro open, and what will it cost?",
        a: "There's no date or price yet. The waitlist gets one email when it opens, with the price in it.",
    },
    {
        q: "Will the hosted version see my traces?",
        a: "Only if you point the SDK at it. Running the engine yourself stays free and keeps every trace on your own disk.",
    },
]

export default function PricingPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Pricing" title="Free on your machine. Pro when your team needs it.">
                <p>Everything in the repository runs locally at no cost. Pro is a hosted version for teams, and it is still being built.</p>
            </PageHeader>

            <section aria-label="Plans" className="mx-auto grid max-w-[1200px] gap-4 px-6 pb-24 lg:grid-cols-2">
                <article className="flex flex-col rounded-[10px] border border-[var(--line)] bg-[var(--paper)] p-8 lg:p-10">
                    <div className="flex items-baseline justify-between">
                        <h2 className="text-[22px] font-medium">Free</h2>
                        <p className="font-mono text-[12px] text-[var(--muted)]">self-hosted</p>
                    </div>
                    <p className="mt-8 text-[56px] font-medium leading-none tracking-[-0.04em]">$0</p>
                    <p className="mt-3 text-[15px] text-[var(--muted)]">For one developer or a whole team on one machine.</p>
                    <ul className="mt-10 space-y-3 border-t border-[var(--line)] pt-8">
                        {FREE.map((f) => (
                            <li key={f} className="flex gap-3 text-[15px]">
                                <Check className="mt-0.5 size-4 shrink-0 text-[var(--blue)]" strokeWidth={1.5} />
                                {f}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-auto pt-10">
                        <FlowButton href="/docs#quick-start" variant="solid" color="var(--blue)">Set it up</FlowButton>
                    </div>
                </article>

                <article className="flex flex-col rounded-[10px] bg-[var(--ink)] p-8 text-[var(--stone)] lg:p-10">
                    <div className="flex items-baseline justify-between">
                        <h2 className="text-[22px] font-medium text-white">Pro</h2>
                        <p className="rounded-[4px] border border-white/20 px-2 py-0.5 font-mono text-[12px]">coming soon</p>
                    </div>
                    <p className="mt-8 text-[56px] font-medium leading-none tracking-[-0.04em] text-white/35">TBA</p>
                    <p className="mt-3 text-[15px] text-white/60">For teams running agents in production.</p>
                    <ul className="mt-10 space-y-3 border-t border-white/10 pt-8">
                        {PRO.map((f) => (
                            <li key={f} className="flex gap-3 text-[15px]">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/40" aria-hidden="true" />
                                {f}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 font-mono text-[12px] text-white/45">Planned, not built yet.</p>
                    <div className="mt-auto pt-10">
                        <WaitlistForm tone="dark" cta="Notify me" />
                    </div>
                </article>
            </section>

            <section aria-labelledby="qa-title" className="border-t border-[var(--line)]">
                <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 lg:grid-cols-12 lg:gap-6">
                    <h2 id="qa-title" className="text-[28px] font-medium tracking-[-0.03em] lg:col-span-4">Questions about plans</h2>
                    <dl className="border-t border-[var(--line)] lg:col-span-7 lg:col-start-6">
                        {QA.map(({ q, a }) => (
                            <div key={q} className="border-b border-[var(--line)] py-6">
                                <dt className="text-[16px] font-medium">{q}</dt>
                                <dd className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{a}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
        </main>
    )
}
