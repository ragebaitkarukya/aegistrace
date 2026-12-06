import { useState } from "react";
import { useAgents, useGenerateReport } from "../hooks/useApi";
import { FileText, Download } from "lucide-react";

export default function Reports() {
    const { data: agents } = useAgents();
    const genMut = useGenerateReport();
    const [selected, setSelected] = useState<string[]>([]);
    const [framework, setFramework] = useState("soc2");

    const toggleAgent = (id: string) => {
        setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    };

    const generate = () => {
        genMut.mutate({ agent_ids: selected, framework });
    };

    return (
        <div style={{ maxWidth: 700 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
                <FileText size={22} style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }} />
                Compliance Reports
            </h2>

            <div style={{ background: "#111633", borderRadius: 12, border: "1px solid #1e293b", padding: 24 }}>
                {/* Agent selector */}
                <label style={{ fontSize: 12, color: "#64748b", textTransform: "uppercase", fontWeight: 600 }}>
                    Select Agents
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "10px 0 20px" }}>
                    {agents?.map((a) => (
                        <button
                            key={a.agent_id}
                            onClick={() => toggleAgent(a.agent_id)}
                            style={{
                                padding: "6px 14px",
                                borderRadius: 20,
                                border: "1px solid",
                                borderColor: selected.includes(a.agent_id) ? "#6366f1" : "#334155",
                                background: selected.includes(a.agent_id) ? "rgba(99,102,241,.15)" : "transparent",
                                color: selected.includes(a.agent_id) ? "#a5b4fc" : "#94a3b8",
                                cursor: "pointer",
                                fontSize: 13,
                            }}
                        >
                            {a.agent_id}
                        </button>
                    ))}
                </div>

                {/* Framework selector */}
                <label style={{ fontSize: 12, color: "#64748b", textTransform: "uppercase", fontWeight: 600 }}>
                    Framework
                </label>
                <div style={{ display: "flex", gap: 8, margin: "10px 0 24px" }}>
                    {["soc2", "gdpr", "custom"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFramework(f)}
                            style={{
                                padding: "8px 20px",
                                borderRadius: 8,
                                border: "1px solid",
                                borderColor: framework === f ? "#6366f1" : "#334155",
                                background: framework === f ? "rgba(99,102,241,.15)" : "transparent",
                                color: framework === f ? "#a5b4fc" : "#94a3b8",
                                cursor: "pointer",
                                fontSize: 13,
                                fontWeight: 600,
                                textTransform: "uppercase",
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Generate button */}
                <button
                    onClick={generate}
                    disabled={genMut.isPending}
                    style={{
                        padding: "12px 28px",
                        borderRadius: 10,
                        border: "none",
                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                        color: "#fff",
                        cursor: "pointer",
                        fontSize: 14,
                        fontWeight: 700,
                        opacity: genMut.isPending ? 0.6 : 1,
                    }}
                >
                    {genMut.isPending ? "Generating…" : "Generate Report"}
                </button>

                {/* Result */}
                {genMut.data && (
                    <div
                        style={{
                            marginTop: 20,
                            background: "#0d1029",
                            borderRadius: 8,
                            padding: 16,
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                        }}
                    >
                        <Download size={18} color="#22c55e" />
                        <div>
                            <p style={{ margin: 0, color: "#22c55e", fontWeight: 600, fontSize: 14 }}>Report Ready!</p>
                            <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 12 }}>
                                {genMut.data.traces_included} traces · {genMut.data.alerts_included} alerts
                            </p>
                            <a
                                href={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}${genMut.data.report_url}`}
                                target="_blank"
                                rel="noreferrer"
                                style={{ color: "#a5b4fc", fontSize: 13 }}
                            >
                                Download Report →
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
