import { useAgents, useKilled, useKillAgent, useReviveAgent } from "../hooks/useApi";
import AnomalyBadge from "../components/AnomalyBadge";
import { useNavigate } from "react-router-dom";
import { Bot } from "lucide-react";

export default function Agents() {
    const { data: agents, isLoading } = useAgents();
    const navigate = useNavigate();
    const { data: killed } = useKilled();
    const kill = useKillAgent();
    const revive = useReviveAgent();
    const killedIds = new Set((killed ?? []).map((k) => k.agent_id));

    return (
        <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
                <Bot size={22} style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }} />
                Agent Overview
            </h2>

            {isLoading && <p style={{ color: "#64748b" }}>Loading…</p>}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {agents?.map((a) => (
                    <div
                        key={a.agent_id}
                        onClick={() => navigate(`/agents/${a.agent_id}`)}
                        style={{
                            background: "#111633",
                            borderRadius: 12,
                            border: "1px solid #1e293b",
                            borderLeft: `3px solid ${a.avg_anomaly_score >= 0.6 ? "#ef4444" : a.avg_anomaly_score >= 0.3 ? "#eab308" : "#22c55e"}`,
                            padding: 20,
                            cursor: "pointer",
                            transition: "transform .15s, box-shadow .15s",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-2px)";
                            e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.3)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "none";
                            e.currentTarget.style.boxShadow = "none";
                        }}
                    >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <h3 style={{ margin: 0, fontSize: 16, color: "#a5b4fc", fontWeight: 700 }}>{a.agent_id}</h3>
                            <AnomalyBadge score={a.avg_anomaly_score} />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 13 }}>
                            <div>
                                <span style={{ color: "#64748b" }}>Total Runs</span>
                                <p style={{ margin: "2px 0 0", fontSize: 18, fontWeight: 700, color: "#e2e8f0" }}>{a.total_runs}</p>
                            </div>
                            <div>
                                <span style={{ color: "#64748b" }}>Error Rate</span>
                                <p style={{ margin: "2px 0 0", fontSize: 18, fontWeight: 700, color: a.error_rate > 10 ? "#ef4444" : "#e2e8f0" }}>{a.error_rate}%</p>
                            </div>
                            <div>
                                <span style={{ color: "#64748b" }}>Killed</span>
                                <p style={{ margin: "2px 0 0", fontSize: 18, fontWeight: 700, color: a.total_killed > 0 ? "#ef4444" : "#e2e8f0" }}>{a.total_killed}</p>
                            </div>
                            <div>
                                <span style={{ color: "#64748b" }}>Last Seen</span>
                                <p style={{ margin: "2px 0 0", fontSize: 12, color: "#94a3b8" }}>{a.last_seen ? new Date(a.last_seen).toLocaleString() : "—"}</p>
                            </div>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, paddingTop: 14, borderTop: "1px solid #1e293b" }}>
                            <span style={{ fontSize: 12, color: killedIds.has(a.agent_id) ? "#ef4444" : "#64748b" }}>
                                {killedIds.has(a.agent_id) ? "On the kill list" : "Allowed to run"}
                            </span>
                            <button
                                type="button"
                                disabled={kill.isPending || revive.isPending}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (killedIds.has(a.agent_id)) revive.mutate(a.agent_id);
                                    else kill.mutate({ agentId: a.agent_id, reason: "killed from dashboard" });
                                }}
                                style={{
                                    fontSize: 12,
                                    padding: "6px 12px",
                                    borderRadius: 6,
                                    cursor: "pointer",
                                    background: "transparent",
                                    color: killedIds.has(a.agent_id) ? "#e2e8f0" : "#ef4444",
                                    border: `1px solid ${killedIds.has(a.agent_id) ? "#334155" : "rgba(239,68,68,.4)"}`,
                                }}
                            >
                                {killedIds.has(a.agent_id) ? "Revive" : "Kill"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {agents && agents.length === 0 && (
                <div style={{ textAlign: "center", color: "#475569", padding: 40 }}>
                    No agents registered yet.
                </div>
            )}
        </div>
    );
}
