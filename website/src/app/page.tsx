"use client"
import { BackgroundPaths } from "@/components/ui/background-paths"

export default function HomePage() {
    return (
        <main className="min-h-screen aegis-page-bg">

            {/* Hero — full viewport animated background paths */}
            <BackgroundPaths title="Know What Your Agent Did" />

            {/* Short product summary — the ONLY other content on this page */}
            <section className="aegis-page-bg px-6 py-20 sm:py-28">
                <div className="max-w-2xl mx-auto text-center">
                    <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-[rgb(var(--aegis-text-muted))] mb-5">
                        What is AegisTrace
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-light text-[rgb(var(--aegis-text-primary))] leading-relaxed mb-6">
                        AegisTrace is a local AI agent observability tool.
                        It captures every decision your agent makes, detects anomalies in
                        real time, and lets you kill a rogue agent instantly — all without
                        sending a single byte to the cloud.
                    </h2>
                    <p className="text-[15px] text-[rgb(var(--aegis-text-muted))] leading-relaxed mb-10 max-w-xl mx-auto">
                        Two lines of Python. No cloud dependency. Full audit trail.
                        SOC2 and GDPR compliance reports on demand.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="/features"
                            className="inline-flex items-center justify-center h-10 px-6 rounded-lg text-[14px] font-medium text-[rgb(var(--aegis-text-muted))] border border-[rgb(var(--aegis-bg-border))] hover:border-violet-500/50 hover:text-[rgb(var(--aegis-text-primary))] transition-all duration-200"
                        >
                            See Features →
                        </a>
                        <a
                            href="/pricing"
                            className="inline-flex items-center justify-center h-10 px-6 rounded-lg text-[14px] font-medium text-[rgb(var(--aegis-text-muted))] border border-[rgb(var(--aegis-bg-border))] hover:border-violet-500/50 hover:text-[rgb(var(--aegis-text-primary))] transition-all duration-200"
                        >
                            View Pricing →
                        </a>
                    </div>
                </div>
            </section>

        </main>
    )
}
