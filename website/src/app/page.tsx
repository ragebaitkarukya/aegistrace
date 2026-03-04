"use client";

export default function Home() {
    return (
        <div style={{ minHeight: "100vh" }}>
            {/* ─── Navigation ──────────────────────────────────────────── */}
            <nav
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 50,
                    backdropFilter: "blur(16px)",
                    background: "rgba(10, 14, 26, 0.8)",
                    borderBottom: "1px solid #1e293b",
                }}
            >
                <div
                    style={{
                        maxWidth: 1200,
                        margin: "0 auto",
                        padding: "14px 24px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <span
                        style={{
                            fontSize: 22,
                            fontWeight: 800,
                            background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a78bfa)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        ◈ AegisTrace
                    </span>
                    <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                        {["Features", "How It Works", "Pricing"].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
                                style={{
                                    color: "#94a3b8",
                                    textDecoration: "none",
                                    fontSize: 14,
                                    fontWeight: 500,
                                    transition: "color .2s",
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.color = "#e2e8f0")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.color = "#94a3b8")
                                }
                            >
                                {item}
                            </a>
                        ))}
                        <a
                            href="https://github.com/aegistrace/aegistrace"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                padding: "8px 20px",
                                borderRadius: 8,
                                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                color: "#fff",
                                textDecoration: "none",
                                fontSize: 14,
                                fontWeight: 600,
                            }}
                        >
                            Get Started
                        </a>
                    </div>
                </div>
            </nav>

            {/* ─── Hero ──────────────────────────────────────────────── */}
            <section
                style={{
                    paddingTop: 150,
                    paddingBottom: 100,
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Gradient orbs */}
                <div
                    style={{
                        position: "absolute",
                        top: -100,
                        left: "20%",
                        width: 500,
                        height: 500,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(99,102,241,.15) 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        top: 50,
                        right: "10%",
                        width: 400,
                        height: 400,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(139,92,246,.12) 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                />

                <div style={{ position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
                    {/* Badge */}
                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "6px 16px",
                            borderRadius: 20,
                            background: "rgba(99,102,241,.1)",
                            border: "1px solid rgba(99,102,241,.25)",
                            marginBottom: 28,
                            fontSize: 13,
                            color: "#a5b4fc",
                            fontWeight: 500,
                        }}
                    >
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
                        Now Open Source
                    </div>

                    <h1
                        style={{
                            fontSize: "clamp(36px, 5vw, 64px)",
                            fontWeight: 900,
                            lineHeight: 1.1,
                            marginBottom: 24,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        The Flight Data Recorder
                        <br />
                        <span
                            style={{
                                background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a78bfa)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            for AI Agents
                        </span>
                    </h1>

                    <p
                        style={{
                            fontSize: 18,
                            color: "#94a3b8",
                            maxWidth: 560,
                            margin: "0 auto 36px",
                            lineHeight: 1.6,
                        }}
                    >
                        Local-first observability and audit SDK that captures every decision
                        your AI agent makes. Zero cloud. Zero telemetry. Your data never leaves
                        your machine.
                    </p>

                    {/* CTA */}
                    <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                        <a
                            href="#get-started"
                            style={{
                                padding: "14px 32px",
                                borderRadius: 10,
                                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                color: "#fff",
                                textDecoration: "none",
                                fontSize: 16,
                                fontWeight: 700,
                                boxShadow: "0 4px 24px rgba(99,102,241,.35)",
                                transition: "transform .2s, box-shadow .2s",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-2px)";
                                e.currentTarget.style.boxShadow = "0 8px 32px rgba(99,102,241,.5)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "none";
                                e.currentTarget.style.boxShadow = "0 4px 24px rgba(99,102,241,.35)";
                            }}
                        >
                            Get Started Free →
                        </a>
                        <a
                            href="https://github.com/aegistrace/aegistrace"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                padding: "14px 32px",
                                borderRadius: 10,
                                background: "transparent",
                                border: "1px solid #334155",
                                color: "#e2e8f0",
                                textDecoration: "none",
                                fontSize: 16,
                                fontWeight: 600,
                            }}
                        >
                            View on GitHub
                        </a>
                    </div>

                    {/* Code preview */}
                    <div
                        style={{
                            marginTop: 56,
                            background: "#111633",
                            borderRadius: 16,
                            border: "1px solid #1e293b",
                            padding: "20px 28px",
                            textAlign: "left",
                            maxWidth: 520,
                            margin: "56px auto 0",
                            boxShadow: "0 20px 60px rgba(0,0,0,.4)",
                        }}
                    >
                        <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
                            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
                            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#eab308" }} />
                            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
                        </div>
                        <pre style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, lineHeight: 1.7, overflow: "auto" }}>
                            <span style={{ color: "#64748b" }}>{"# pip install aegistrace\n"}</span>
                            <span style={{ color: "#c084fc" }}>from </span>
                            <span style={{ color: "#e2e8f0" }}>aegistrace </span>
                            <span style={{ color: "#c084fc" }}>import </span>
                            <span style={{ color: "#e2e8f0" }}>{"tracer\n\n"}</span>
                            <span style={{ color: "#fbbf24" }}>@tracer.watch</span>
                            <span style={{ color: "#e2e8f0" }}>{"(agent_id="}</span>
                            <span style={{ color: "#22c55e" }}>{'"my_agent"'}</span>
                            <span style={{ color: "#e2e8f0" }}>{")\n"}</span>
                            <span style={{ color: "#c084fc" }}>def </span>
                            <span style={{ color: "#60a5fa" }}>run</span>
                            <span style={{ color: "#e2e8f0" }}>{"(task):\n"}</span>
                            <span style={{ color: "#64748b" }}>{"    "}</span>
                            <span style={{ color: "#64748b" }}>{"# Your existing agent code\n"}</span>
                            <span style={{ color: "#e2e8f0" }}>{"    "}</span>
                            <span style={{ color: "#c084fc" }}>return </span>
                            <span style={{ color: "#e2e8f0" }}>{"result"}</span>
                        </pre>
                    </div>
                </div>
            </section>

            {/* ─── Features ─────────────────────────────────────────── */}
            <section id="features" style={{ padding: "80px 24px", maxWidth: 1200, margin: "0 auto" }}>
                <h2
                    style={{
                        fontSize: 36,
                        fontWeight: 800,
                        textAlign: "center",
                        marginBottom: 16,
                    }}
                >
                    Why AegisTrace?
                </h2>
                <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: 56, fontSize: 16 }}>
                    Everything you need to monitor, debug, and audit your AI agents.
                </p>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: 20,
                    }}
                >
                    {[
                        {
                            icon: "🛡️",
                            title: "100% Local & Private",
                            desc: "All data stays on your machine. Zero cloud, zero telemetry, zero external calls. Your traces are yours alone.",
                        },
                        {
                            icon: "⚡",
                            title: "2-Line Integration",
                            desc: "Just import and decorate. Works with LangChain, AutoGen, CrewAI, and any Python agent framework.",
                        },
                        {
                            icon: "🧠",
                            title: "3-Layer Forensics",
                            desc: "Captures the cognitive (WHY), operational (WHAT), and contextual (WHEN) layers of every agent decision.",
                        },
                        {
                            icon: "🔴",
                            title: "Kill Switch",
                            desc: "Automatic anomaly detection with real-time kill switch. Stops rogue agents before they cause damage.",
                        },
                        {
                            icon: "📊",
                            title: "Real-Time Dashboard",
                            desc: "Live feed, trace timeline viewer, agent analytics, and anomaly alerts — all in a beautiful local UI.",
                        },
                        {
                            icon: "📋",
                            title: "Compliance Reports",
                            desc: "One-click SOC2, GDPR, and custom compliance reports with cryptographic integrity proofs.",
                        },
                    ].map((f, i) => (
                        <div
                            key={i}
                            style={{
                                background: "#111633",
                                borderRadius: 16,
                                border: "1px solid #1e293b",
                                padding: 28,
                                transition: "transform .2s, box-shadow .2s",
                                cursor: "default",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-4px)";
                                e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,.3)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "none";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        >
                            <span style={{ fontSize: 32, display: "block", marginBottom: 14 }}>{f.icon}</span>
                            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: "#e2e8f0" }}>{f.title}</h3>
                            <p style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.6 }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── How It Works ─────────────────────────────────────── */}
            <section id="how-it-works" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
                <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 56 }}>
                    How It Works
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
                    {[
                        {
                            step: "01",
                            title: "Install the SDK",
                            desc: "pip install aegistrace — one command, zero config. Works with Python 3.10+.",
                            color: "#6366f1",
                        },
                        {
                            step: "02",
                            title: "Decorate Your Agent",
                            desc: "Add @tracer.watch() to your agent function. That's it — 2 lines of code. Your agent runs normally.",
                            color: "#8b5cf6",
                        },
                        {
                            step: "03",
                            title: "Start the Local Engine",
                            desc: "Run the AegisTrace engine on localhost. All traces flow to your local database — nothing leaves your machine.",
                            color: "#a78bfa",
                        },
                        {
                            step: "04",
                            title: "Monitor & Audit",
                            desc: "Open the dashboard to see live traces, anomaly alerts, and generate one-click compliance reports.",
                            color: "#c4b5fd",
                        },
                    ].map((s, i) => (
                        <div key={i} style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
                            <span
                                style={{
                                    fontSize: 32,
                                    fontWeight: 900,
                                    color: s.color,
                                    opacity: 0.6,
                                    minWidth: 50,
                                    fontFamily: "'JetBrains Mono', monospace",
                                }}
                            >
                                {s.step}
                            </span>
                            <div>
                                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>{s.title}</h3>
                                <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.6 }}>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── Pricing ──────────────────────────────────────────── */}
            <section id="pricing" style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
                <h2 style={{ fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 16 }}>
                    Simple Pricing
                </h2>
                <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: 56, fontSize: 16 }}>
                    Open source core. Premium add-ons for teams.
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
                    {/* Free */}
                    <div
                        style={{
                            background: "#111633",
                            borderRadius: 16,
                            border: "1px solid #1e293b",
                            padding: 32,
                            textAlign: "center",
                        }}
                    >
                        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Open Source</h3>
                        <p style={{ color: "#64748b", fontSize: 13, marginBottom: 20 }}>For developers & indie hackers</p>
                        <div style={{ fontSize: 48, fontWeight: 900, marginBottom: 4 }}>Free</div>
                        <p style={{ color: "#64748b", fontSize: 13, marginBottom: 24 }}>Forever</p>
                        <ul style={{ textAlign: "left", listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                            {["Full SDK + Engine + Dashboard", "Unlimited local traces", "Rule-based anomaly detection", "Kill switch", "Community support"].map((f) => (
                                <li key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#94a3b8" }}>
                                    <span style={{ color: "#22c55e" }}>✓</span> {f}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Pro */}
                    <div
                        style={{
                            background: "linear-gradient(135deg, rgba(99,102,241,.08), rgba(139,92,246,.08))",
                            borderRadius: 16,
                            border: "1px solid rgba(99,102,241,.3)",
                            padding: 32,
                            textAlign: "center",
                            position: "relative",
                        }}
                    >
                        <span
                            style={{
                                position: "absolute",
                                top: -12,
                                right: 20,
                                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                padding: "4px 14px",
                                borderRadius: 12,
                                fontSize: 11,
                                fontWeight: 700,
                                color: "#fff",
                            }}
                        >
                            MOST POPULAR
                        </span>
                        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4, color: "#a5b4fc" }}>Pro</h3>
                        <p style={{ color: "#64748b", fontSize: 13, marginBottom: 20 }}>For teams & startups</p>
                        <div style={{ fontSize: 48, fontWeight: 900, marginBottom: 4 }}>
                            $29<span style={{ fontSize: 16, color: "#64748b" }}>/mo</span>
                        </div>
                        <p style={{ color: "#64748b", fontSize: 13, marginBottom: 24 }}>per seat</p>
                        <ul style={{ textAlign: "left", listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                            {["Everything in Free", "ML-powered anomaly detection", "PDF compliance reports", "Team dashboards", "Priority support", "Custom rules engine"].map((f) => (
                                <li key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#c4b5fd" }}>
                                    <span style={{ color: "#22c55e" }}>✓</span> {f}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Enterprise */}
                    <div
                        style={{
                            background: "#111633",
                            borderRadius: 16,
                            border: "1px solid #1e293b",
                            padding: 32,
                            textAlign: "center",
                        }}
                    >
                        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Enterprise</h3>
                        <p style={{ color: "#64748b", fontSize: 13, marginBottom: 20 }}>For regulated industries</p>
                        <div style={{ fontSize: 48, fontWeight: 900, marginBottom: 4 }}>Custom</div>
                        <p style={{ color: "#64748b", fontSize: 13, marginBottom: 24 }}>Contact sales</p>
                        <ul style={{ textAlign: "left", listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                            {["Everything in Pro", "On-prem deployment support", "SOC2 / HIPAA compliance", "Dedicated support engineer", "Custom SLA", "Audit certification"].map((f) => (
                                <li key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#94a3b8" }}>
                                    <span style={{ color: "#22c55e" }}>✓</span> {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ─── CTA ──────────────────────────────────────────────── */}
            <section
                id="get-started"
                style={{
                    padding: "80px 24px",
                    textAlign: "center",
                    position: "relative",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "radial-gradient(ellipse at center, rgba(99,102,241,.08) 0%, transparent 70%)",
                    }}
                />
                <div style={{ position: "relative", zIndex: 1, maxWidth: 600, margin: "0 auto" }}>
                    <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
                        Ready to trace your agents?
                    </h2>
                    <p style={{ color: "#94a3b8", fontSize: 16, marginBottom: 32, lineHeight: 1.6 }}>
                        Install AegisTrace in under 30 seconds. No signup required.
                    </p>
                    <div
                        style={{
                            background: "#111633",
                            borderRadius: 12,
                            border: "1px solid #1e293b",
                            padding: "16px 24px",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 12,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 15,
                            marginBottom: 24,
                        }}
                    >
                        <span style={{ color: "#64748b" }}>$</span>
                        <span style={{ color: "#e2e8f0" }}>pip install aegistrace</span>
                    </div>
                </div>
            </section>

            {/* ─── Footer ───────────────────────────────────────────── */}
            <footer
                style={{
                    borderTop: "1px solid #1e293b",
                    padding: "40px 24px",
                    maxWidth: 1200,
                    margin: "0 auto",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 20,
                }}
            >
                <div>
                    <span
                        style={{
                            fontSize: 18,
                            fontWeight: 800,
                            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        ◈ AegisTrace
                    </span>
                    <p style={{ color: "#475569", fontSize: 13, marginTop: 4 }}>
                        © 2026 AegisTrace. All rights reserved.
                    </p>
                </div>
                <div style={{ display: "flex", gap: 24 }}>
                    {["GitHub", "Documentation", "Discord"].map((link) => (
                        <a
                            key={link}
                            href="#"
                            style={{ color: "#64748b", textDecoration: "none", fontSize: 14 }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#e2e8f0")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
                        >
                            {link}
                        </a>
                    ))}
                </div>
            </footer>
        </div>
    );
}
