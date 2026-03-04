import { useAlerts, useReviewAlert } from "../hooks/useApi";
import { useNavigate } from "react-router-dom";
import AnomalyBadge from "../components/AnomalyBadge";
import { AlertTriangle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

const sevColors: Record<string, string> = {
    critical: "#ef4444",
    high: "#f97316",
    warning: "#eab308",
};

export default function Alerts() {
    const { data: alerts, isLoading } = useAlerts();
    const reviewMut = useReviewAlert();
    const navigate = useNavigate();
    const qc = useQueryClient();

    const handleReview = (alertId: string, status: string) => {
        reviewMut.mutate(
            { alertId, status },
            { onSuccess: () => qc.invalidateQueries({ queryKey: ["alerts"] }) }
        );
    };

    return (
        <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
                <AlertTriangle size={22} style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }} />
                Anomaly Alerts
            </h2>

            {isLoading && <p style={{ color: "#64748b" }}>Loading…</p>}

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {alerts?.map((a) => (
                    <div
                        key={a.alert_id}
                        style={{
                            background: "#111633",
                            borderRadius: 12,
                            border: "1px solid #1e293b",
                            borderLeft: `3px solid ${sevColors[a.severity] || "#64748b"}`,
                            padding: "14px 18px",
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                        }}
                    >
                        {/* Severity */}
                        <span
                            style={{
                                padding: "3px 10px",
                                borderRadius: 6,
                                background: `${sevColors[a.severity]}22`,
                                color: sevColors[a.severity],
                                fontSize: 11,
                                fontWeight: 700,
                                textTransform: "uppercase",
                                minWidth: 70,
                                textAlign: "center",
                            }}
                        >
                            {a.severity}
                        </span>

                        {/* Agent & Reasons */}
                        <div style={{ flex: 1 }}>
                            <span style={{ color: "#a5b4fc", fontWeight: 600, fontSize: 13 }}>{a.agent_id}</span>
                            <p style={{ margin: "4px 0 0", color: "#94a3b8", fontSize: 12 }}>
                                {a.reasons.join(" · ")}
                            </p>
                        </div>

                        <AnomalyBadge score={a.anomaly_score} />

                        <span style={{ color: "#475569", fontSize: 11, minWidth: 70 }}>
                            {a.timestamp ? new Date(a.timestamp).toLocaleTimeString() : ""}
                        </span>

                        {/* Actions */}
                        <div style={{ display: "flex", gap: 6 }}>
                            <button
                                onClick={() => navigate(`/trace/${a.trace_id}`)}
                                style={{
                                    padding: "5px 10px",
                                    borderRadius: 6,
                                    border: "1px solid #334155",
                                    background: "transparent",
                                    color: "#94a3b8",
                                    cursor: "pointer",
                                    fontSize: 11,
                                }}
                            >
                                View
                            </button>
                            {a.status === "new" && (
                                <button
                                    onClick={() => handleReview(a.alert_id, "reviewed")}
                                    style={{
                                        padding: "5px 10px",
                                        borderRadius: 6,
                                        border: "none",
                                        background: "rgba(99,102,241,.15)",
                                        color: "#a5b4fc",
                                        cursor: "pointer",
                                        fontSize: 11,
                                    }}
                                >
                                    ✓ Mark Reviewed
                                </button>
                            )}
                        </div>

                        {a.status !== "new" && (
                            <span style={{ fontSize: 11, color: "#22c55e" }}>✓ {a.status}</span>
                        )}
                    </div>
                ))}
            </div>

            {alerts && alerts.length === 0 && (
                <div style={{ textAlign: "center", color: "#475569", padding: 40 }}>
                    No alerts yet — your agents are behaving! 🎉
                </div>
            )}
        </div>
    );
}
