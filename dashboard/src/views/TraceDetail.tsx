import { useParams, useNavigate } from "react-router-dom";
import { useTrace } from "../hooks/useApi";
import AnomalyBadge from "../components/AnomalyBadge";
import { ArrowLeft, Brain, Zap, Globe, Shield } from "lucide-react";

const card = {
    background: "#111633",
    borderRadius: 12,
    border: "1px solid #1e293b",
    padding: 20,
    marginBottom: 16,
};

export default function TraceDetail() {
    const { traceId } = useParams();
    const { data: t, isLoading } = useTrace(traceId || "");
    const navigate = useNavigate();

    if (isLoading) return <p style={{ color: "#64748b" }}>Loading…</p>;
    if (!t) return <p style={{ color: "#ef4444" }}>Trace not found</p>;

    return (
        <div style={{ maxWidth: 900 }}>
            <button
                onClick={() => navigate(-1)}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    background: "none",
                    border: "none",
                    color: "#94a3b8",
                    cursor: "pointer",
                    fontSize: 14,
                    marginBottom: 16,
                }}
            >
                <ArrowLeft size={16} /> Back
            </button>

            {/* Header */}
            <div style={{ ...card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
                        {t.agent_id}
                    </h2>
                    <span style={{ color: "#64748b", fontSize: 12 }}>
                        {t.trace_id} · {t.session_id}
                    </span>
                </div>
                <AnomalyBadge score={t.anomaly_score} />
            </div>

            {/* Cognitive Layer */}
            <div style={card}>
                <h3 style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: "#a5b4fc", marginTop: 0 }}>
                    <Brain size={18} /> Cognitive Layer
                </h3>
                <div style={{ background: "#0d1029", borderRadius: 8, padding: 14, marginBottom: 12 }}>
                    <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase" }}>Prompt Received</label>
                    <p style={{ margin: "6px 0 0", color: "#e2e8f0", fontSize: 14 }}>{t.prompt_received}</p>
                </div>
                {t.reasoning_chain.length > 0 && (
                    <div style={{ background: "#0d1029", borderRadius: 8, padding: 14 }}>
                        <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase" }}>Reasoning Chain</label>
                        <ol style={{ margin: "8px 0 0", paddingLeft: 18, color: "#94a3b8", fontSize: 13 }}>
                            {t.reasoning_chain.map((step, i) => (
                                <li key={i} style={{ marginBottom: 4 }}>{step}</li>
                            ))}
                        </ol>
                    </div>
                )}
                {t.model_used && (
                    <p style={{ margin: "10px 0 0", color: "#64748b", fontSize: 12 }}>Model: <span style={{ color: "#e2e8f0" }}>{t.model_used}</span></p>
                )}
            </div>

            {/* Operational Layer */}
            <div style={card}>
                <h3 style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: "#fbbf24", marginTop: 0 }}>
                    <Zap size={18} /> Operational Layer
                </h3>
                {t.actions_taken.length === 0 ? (
                    <p style={{ color: "#475569", fontSize: 13 }}>No actions recorded</p>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {t.actions_taken.map((a, i) => (
                            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "#0d1029", borderRadius: 8, padding: "8px 12px", fontSize: 13 }}>
                                <span style={{ color: a.success ? "#22c55e" : "#ef4444" }}>{a.success ? "✓" : "✗"}</span>
                                <span style={{ color: "#a5b4fc", fontWeight: 600, minWidth: 110 }}>{a.action_type}</span>
                                <span style={{ color: "#94a3b8", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.target}</span>
                                {a.duration_ms != null && <span style={{ color: "#475569", fontSize: 11 }}>{a.duration_ms}ms</span>}
                            </div>
                        ))}
                    </div>
                )}
                {t.tools_invoked.length > 0 && (
                    <p style={{ margin: "10px 0 0", color: "#64748b", fontSize: 12 }}>
                        Tools: {t.tools_invoked.join(", ")}
                    </p>
                )}
            </div>

            {/* Contextual Layer */}
            <div style={card}>
                <h3 style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: "#34d399", marginTop: 0 }}>
                    <Globe size={18} /> Contextual Layer
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 13 }}>
                    <div><span style={{ color: "#64748b" }}>Input Hash:</span> <span style={{ color: "#e2e8f0", fontFamily: "monospace", fontSize: 12 }}>{t.input_data_hash || "—"}</span></div>
                    <div><span style={{ color: "#64748b" }}>Output Hash:</span> <span style={{ color: "#e2e8f0", fontFamily: "monospace", fontSize: 12 }}>{t.output_data_hash || "—"}</span></div>
                    <div><span style={{ color: "#64748b" }}>Execution Time:</span> <span style={{ color: "#e2e8f0" }}>{t.execution_time_ms != null ? `${t.execution_time_ms}ms` : "—"}</span></div>
                    <div><span style={{ color: "#64748b" }}>Session:</span> <span style={{ color: "#e2e8f0" }}>{t.session_id}</span></div>
                </div>
            </div>

            {/* AegisTrace Analysis */}
            <div style={card}>
                <h3 style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: "#f87171", marginTop: 0 }}>
                    <Shield size={18} /> AegisTrace Analysis
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
                    <AnomalyBadge score={t.anomaly_score} />
                    <span style={{ color: "#64748b", fontSize: 13 }}>Status: <strong style={{ color: "#e2e8f0" }}>{t.status}</strong></span>
                </div>
                {t.anomaly_reasons.length > 0 && (
                    <div style={{ background: "#0d1029", borderRadius: 8, padding: 12 }}>
                        <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase" }}>Triggered Rules</label>
                        <ul style={{ margin: "6px 0 0", paddingLeft: 18, color: "#f97316", fontSize: 13 }}>
                            {t.anomaly_reasons.map((r, i) => <li key={i}>{r}</li>)}
                        </ul>
                    </div>
                )}
                {t.kill_reason && (
                    <p style={{ marginTop: 10, color: "#ef4444", fontSize: 13 }}>Kill Reason: {t.kill_reason}</p>
                )}
            </div>

            {/* Output */}
            {(t.final_output || t.error) && (
                <div style={card}>
                    <h3 style={{ fontSize: 15, marginTop: 0, color: "#94a3b8" }}>Output</h3>
                    {t.final_output && <pre style={{ background: "#0d1029", borderRadius: 8, padding: 14, color: "#22c55e", fontSize: 13, overflow: "auto" }}>{t.final_output}</pre>}
                    {t.error && <pre style={{ background: "#0d1029", borderRadius: 8, padding: 14, color: "#ef4444", fontSize: 13, overflow: "auto" }}>{t.error}</pre>}
                </div>
            )}
        </div>
    );
}
