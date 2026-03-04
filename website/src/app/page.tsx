"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { PricingContainer } from "@/components/ui/pricing-container";
import { BackgroundGrid } from "@/components/ui/text-styles";

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800">
            {/* ─── Navigation ──────────────────────────────────────────── */}
            <nav
                className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl"
                style={{
                    background: "rgba(10, 14, 26, 0.8)",
                    borderBottom: "1px solid #1e293b",
                }}
            >
                <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex justify-between items-center">
                    <span className="text-xl font-extrabold bg-gradient-to-r from-indigo-400 via-violet-500 to-purple-400 bg-clip-text text-transparent">
                        ◈ AegisTrace
                    </span>
                    <div className="flex gap-7 items-center">
                        {["Features", "How It Works", "Pricing"].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
                                className="text-slate-400 hover:text-slate-100 text-sm font-medium transition-colors duration-200"
                            >
                                {item}
                            </a>
                        ))}
                        <a
                            href="https://github.com/sad-bilota/aegistrace"
                            target="_blank"
                            rel="noreferrer"
                            className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-200"
                        >
                            Get Started
                        </a>
                    </div>
                </div>
            </nav>

            {/* ─── Hero — BackgroundPaths Component ─────────────────── */}
            <BackgroundPaths title="Know What Your Agent Did" />

            {/* ─── Hero Subtitle Section with Text Styles ──────────── */}
            <section className="relative overflow-hidden -mt-32 pb-24">
                <BackgroundGrid />
                <div className="floating-dot" style={{ top: "25%", left: "15%", animationDelay: "0.5s" }} />
                <div className="floating-dot" style={{ top: "60%", left: "85%", animationDelay: "1s" }} />
                <div className="floating-dot" style={{ top: "40%", left: "10%", animationDelay: "1.5s" }} />
                <div className="floating-dot" style={{ top: "75%", left: "90%", animationDelay: "2s" }} />

                <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
                    <p className="aegis-mono-label mb-4">
                        <span className="word-animate" data-delay="0">Zero</span>
                        <span className="word-animate" data-delay="200">cloud.</span>
                        <span className="word-animate" data-delay="400">Zero</span>
                        <span className="word-animate" data-delay="600">telemetry.</span>
                    </p>
                    <p className="text-lg text-slate-400 aegis-heading-secondary">
                        <span className="word-animate" data-delay="1600">Local-first</span>
                        <span className="word-animate" data-delay="1750">observability</span>
                        <span className="word-animate" data-delay="1900">and</span>
                        <span className="word-animate" data-delay="2050">audit</span>
                        <span className="word-animate" data-delay="2200">SDK</span>
                        <span className="word-animate" data-delay="2350">that</span>
                        <span className="word-animate" data-delay="2500">captures</span>
                        <span className="word-animate" data-delay="2650">every</span>
                        <span className="word-animate" data-delay="2800">decision</span>
                        <span className="word-animate" data-delay="2950">your</span>
                        <span className="word-animate" data-delay="3100">AI</span>
                        <span className="word-animate" data-delay="3250">agent</span>
                        <span className="word-animate" data-delay="3400">makes.</span>
                    </p>
                    <div className="aegis-divider my-8 w-16 mx-auto" />

                    {/* Code Preview */}
                    <div className="mt-8 bg-[#111633] rounded-2xl border border-slate-700/50 p-5 text-left max-w-lg mx-auto shadow-2xl shadow-black/40">
                        <div className="flex gap-1.5 mb-3.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                        </div>
                        <pre className="font-mono text-sm leading-7 overflow-auto">
                            <span className="text-slate-500">{"# pip install aegistrace\n"}</span>
                            <span className="text-purple-400">from </span>
                            <span className="text-slate-200">aegistrace </span>
                            <span className="text-purple-400">import </span>
                            <span className="text-slate-200">{"tracer\n\n"}</span>
                            <span className="text-amber-300">@tracer.watch</span>
                            <span className="text-slate-200">{"(agent_id="}</span>
                            <span className="text-green-400">{'"my_agent"'}</span>
                            <span className="text-slate-200">{")\n"}</span>
                            <span className="text-purple-400">def </span>
                            <span className="text-blue-400">run</span>
                            <span className="text-slate-200">{"(task):\n"}</span>
                            <span className="text-slate-500">{"    # Your existing agent code\n"}</span>
                            <span className="text-purple-400">{"    return "}</span>
                            <span className="text-slate-200">{"result"}</span>
                        </pre>
                    </div>

                    {/* Three dots decoration */}
                    <div className="flex justify-center space-x-4 opacity-0 mt-8"
                        style={{ animation: "word-appear 1s ease-out forwards", animationDelay: "4.2s" }}>
                        <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40" />
                        <div className="w-1 h-1 bg-slate-300 rounded-full opacity-60" />
                        <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40" />
                    </div>
                </div>
            </section>

            {/* ─── Features ─────────────────────────────────────────── */}
            <section id="features" className="py-20 px-6 max-w-[1200px] mx-auto">
                <div className="text-center mb-14">
                    <p className="aegis-mono-label mb-3">
                        <span className="word-animate" data-delay="0">Core</span>
                        <span className="word-animate" data-delay="200">capabilities</span>
                    </p>
                    <h2 className="text-4xl font-extrabold text-slate-50 text-decoration-aegis aegis-heading-primary">
                        Why AegisTrace?
                    </h2>
                    <div className="aegis-divider my-6 w-16 mx-auto" />
                    <p className="text-slate-400 text-base mt-4">
                        Everything you need to monitor, debug, and audit your AI agents.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {[
                        { icon: "🛡️", title: "100% Local & Private", desc: "All data stays on your machine. Zero cloud, zero telemetry, zero external calls. Your traces are yours alone." },
                        { icon: "⚡", title: "2-Line Integration", desc: "Just import and decorate. Works with LangChain, AutoGen, CrewAI, and any Python agent framework." },
                        { icon: "🧠", title: "3-Layer Forensics", desc: "Captures the cognitive (WHY), operational (WHAT), and contextual (WHEN) layers of every agent decision." },
                        { icon: "🔴", title: "Kill Switch", desc: "Automatic anomaly detection with real-time kill switch. Stops rogue agents before they cause damage." },
                        { icon: "📊", title: "Real-Time Dashboard", desc: "Live feed, trace timeline viewer, agent analytics, and anomaly alerts — all in a beautiful local UI." },
                        { icon: "📋", title: "Compliance Reports", desc: "One-click SOC2, GDPR, and custom compliance reports with cryptographic integrity proofs." },
                    ].map((f, i) => (
                        <div
                            key={i}
                            className="bg-[#111633] rounded-2xl border border-slate-700/50 p-7 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 transition-all duration-200 cursor-default"
                        >
                            <span className="text-3xl block mb-3.5">{f.icon}</span>
                            <h3 className="text-lg font-bold text-slate-100 mb-2">{f.title}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── How It Works ─────────────────────────────────────── */}
            <section id="how-it-works" className="py-20 px-6 max-w-[900px] mx-auto">
                <div className="text-center mb-14">
                    <p className="aegis-mono-label mb-3">
                        <span className="word-animate" data-delay="0">Getting</span>
                        <span className="word-animate" data-delay="200">started</span>
                    </p>
                    <h2 className="text-4xl font-extrabold text-slate-50 text-decoration-aegis aegis-heading-primary">
                        How It Works
                    </h2>
                    <div className="aegis-divider my-6 w-16 mx-auto" />
                </div>

                <div className="flex flex-col gap-10">
                    {[
                        { step: "01", title: "Install the SDK", desc: "pip install aegistrace — one command, zero config. Works with Python 3.10+.", color: "text-indigo-400" },
                        { step: "02", title: "Decorate Your Agent", desc: "Add @tracer.watch() to your agent function. That's it — 2 lines of code. Your agent runs normally.", color: "text-violet-400" },
                        { step: "03", title: "Start the Local Engine", desc: "Run the AegisTrace engine on localhost. All traces flow to your local database — nothing leaves your machine.", color: "text-purple-400" },
                        { step: "04", title: "Monitor & Audit", desc: "Open the dashboard to see live traces, anomaly alerts, and generate one-click compliance reports.", color: "text-purple-300" },
                    ].map((s, i) => (
                        <div key={i} className="flex gap-6 items-start">
                            <span className={`text-3xl font-black ${s.color} opacity-60 min-w-[50px] font-mono`}>
                                {s.step}
                            </span>
                            <div>
                                <h3 className="text-xl font-bold text-slate-100 mb-1.5">{s.title}</h3>
                                <p className="text-slate-400 text-[15px] leading-relaxed">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── Pricing — Interactive Component ─────────────────── */}
            <section id="pricing" className="py-20 px-6">
                <PricingContainer
                    title="Simple, Transparent Pricing"
                    plans={[
                        {
                            name: "Free",
                            monthlyPrice: 0,
                            yearlyPrice: 0,
                            features: ["1,000 traces/month", "7-day history", "Basic anomaly scoring", "Community support"],
                            isPopular: false,
                            accent: "bg-slate-600"
                        },
                        {
                            name: "Pro",
                            monthlyPrice: 49,
                            yearlyPrice: 490,
                            features: ["Unlimited traces", "90-day history", "Kill switch", "Compliance reports", "Email alerts"],
                            isPopular: true,
                            accent: "bg-violet-600"
                        },
                        {
                            name: "Business",
                            monthlyPrice: 299,
                            yearlyPrice: 2990,
                            features: ["Everything in Pro", "Unlimited agents", "SOC2 + GDPR", "Slack webhooks", "Priority support"],
                            isPopular: false,
                            accent: "bg-indigo-700"
                        }
                    ]}
                />
            </section>

            {/* ─── CTA ──────────────────────────────────────────────── */}
            <section className="py-20 px-6 text-center relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)]" />
                <div className="relative z-10 max-w-xl mx-auto">
                    <h2 className="text-4xl font-extrabold text-slate-50 mb-4 text-decoration-aegis aegis-heading-primary">
                        Ready to trace your agents?
                    </h2>
                    <p className="text-slate-400 text-base mb-8 leading-relaxed aegis-heading-secondary">
                        Install AegisTrace in under 30 seconds. No signup required.
                    </p>
                    <div className="bg-[#111633] rounded-xl border border-slate-700/50 px-6 py-4 inline-flex items-center gap-3 font-mono text-[15px] mb-6">
                        <span className="text-slate-500">$</span>
                        <span className="text-slate-100">pip install aegistrace</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
