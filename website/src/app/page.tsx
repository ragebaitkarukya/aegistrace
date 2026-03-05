"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { FeatureCard } from "@/components/ui/aegis-feature-card";
import { Eye, ShieldCheck, FileText } from "lucide-react";

export default function Home() {
    return (
        <main className="aegis-page-bg">
            {/* ─── Hero — BackgroundPaths Component ─────────────────── */}
            <BackgroundPaths title="Know What Your Agent Did" />

            {/* ─── Why AegisTrace — Feature Cards with Meteors ──────── */}
            <section className="aegis-section-alt py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[rgb(var(--aegis-text-muted))] mb-3">
                            Why AegisTrace
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-light text-[rgb(var(--aegis-text-primary))]">
                            Built for AI engineers who care about control
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <FeatureCard
                            icon={<Eye className="w-4 h-4" />}
                            title="Complete Trace Visibility"
                            description="Every decision your agent makes — every prompt, every tool call, every reasoning step — captured with cryptographic integrity."
                            meteorCount={12}
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="w-4 h-4" />}
                            title="Real-Time Anomaly Detection"
                            description="Rule-based and ML scoring flags prompt injection, data exfiltration, shell commands, and other threats the moment they appear."
                            meteorCount={12}
                        />
                        <FeatureCard
                            icon={<FileText className="w-4 h-4" />}
                            title="One-Click Compliance Reports"
                            description="Generate SOC2 and GDPR-ready audit reports instantly. Prove to insurers and clients exactly what your agent did and when."
                            meteorCount={12}
                        />
                    </div>
                </div>
            </section>

            {/* ─── Quick Setup Preview ──────────────────────────── */}
            <section className="py-24 px-6">
                <div className="max-w-2xl mx-auto text-center">
                    <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[rgb(var(--aegis-text-muted))] mb-3">
                        Getting Started
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-light text-[rgb(var(--aegis-text-primary))] mb-8">
                        Two lines of code. That&apos;s it.
                    </h2>

                    {/* Code Preview */}
                    <div className="bg-[rgb(var(--aegis-bg-card))] border border-[rgb(var(--aegis-bg-border))] rounded-2xl p-5 text-left max-w-lg mx-auto shadow-2xl">
                        <div className="flex gap-1.5 mb-3.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                        </div>
                        <pre className="font-mono text-sm leading-7 overflow-auto">
                            <span className="text-[rgb(var(--aegis-text-muted))]">{"# pip install aegistrace\n"}</span>
                            <span className="text-violet-400">from </span>
                            <span className="text-[rgb(var(--aegis-text-primary))]">aegistrace </span>
                            <span className="text-violet-400">import </span>
                            <span className="text-[rgb(var(--aegis-text-primary))]">{"tracer\n\n"}</span>
                            <span className="text-amber-400">@tracer.watch</span>
                            <span className="text-[rgb(var(--aegis-text-primary))]">{"(agent_id="}</span>
                            <span className="text-emerald-400">{'"my_agent"'}</span>
                            <span className="text-[rgb(var(--aegis-text-primary))]">{")\n"}</span>
                            <span className="text-violet-400">def </span>
                            <span className="text-cyan-400">run</span>
                            <span className="text-[rgb(var(--aegis-text-primary))]">{"(task):\n"}</span>
                            <span className="text-[rgb(var(--aegis-text-muted))]">{"    # Your existing agent code\n"}</span>
                            <span className="text-violet-400">{"    return "}</span>
                            <span className="text-[rgb(var(--aegis-text-primary))]">{"result"}</span>
                        </pre>
                    </div>
                </div>
            </section>
        </main>
    );
}
