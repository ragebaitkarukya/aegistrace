import { useTraces } from "../hooks/useApi";
import { useNavigate } from "react-router-dom";
import AnomalyBadge from "../components/AnomalyBadge";

function timeAgo(ts: string): string {
    const diff = (Date.now() - new Date(ts).getTime()) / 1000;
    if (diff < 60) return `${Math.floor(diff)}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
}

export default function LiveFeed() {
    const { data: traces, isLoading } = useTraces();
    const navigate = useNavigate();

    return (
        <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
                ◉ Live Feed
            </h2>

            {isLoading && <p style={{ color: "#64748b" }}>Loading traces…</p>}

            <div
                style={{
                    background: "#111633",
                    borderRadius: 12,
                    border: "1px solid #1e293b",
                    overflow: "hidden",
                }}
            >
                {/* Header row */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "160px 1fr 130px 90px 80px 90px",
                        padding: "10px 16px",
                        background: "#0d1029",
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#64748b",
                        textTransform: "uppercase",
                        letterSpacing: ".5px",
                    }}
                >
                    <span>Agent</span>
                    <span>Task</span>
                    <span>Anomaly</span>
                    <span>Status</span>
                    <span>Time</span>
                    <span>When</span>
                </div>

                {traces?.map((t) => (
                    <div
                        key={t.trace_id}
                        onClick={() => navigate(`/trace/${t.trace_id}`)}
                        style={{
                            display: "grid",
                            gridTemplateColumns: "160px 1fr 130px 90px 80px 90px",
                            padding: "12px 16px",
                            borderTop: "1px solid #1a1f3d",
                            cursor: "pointer",
                            transition: "background .15s",
                            alignItems: "center",
                            fontSize: 13,
                        }}
                        onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "rgba(99,102,241,.06)")
                        }
                        onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "transparent")
                        }
                    >
                        <span style={{ color: "#a5b4fc", fontWeight: 600, fontSize: 12 }}>
                            {t.agent_id}
                        </span>
                        <span
                            style={{
                                color: "#94a3b8",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {t.prompt_received?.slice(0, 60) || "—"}
                        </span>
                        <AnomalyBadge score={t.anomaly_score} />
                        <span
                            style={{
                                color:
                                    t.status === "killed"
                                        ? "#ef4444"
                                        : t.status === "error"
                                            ? "#f97316"
                                            : t.status === "flagged"
                                                ? "#eab308"
                                                : "#22c55e",
                                fontWeight: 500,
                                fontSize: 12,
                            }}
                        >
                            {t.status}
                        </span>
                        <span style={{ color: "#64748b", fontSize: 12 }}>
                            {t.execution_time_ms != null ? `${t.execution_time_ms}ms` : "—"}
                        </span>
                        <span style={{ color: "#475569", fontSize: 11 }}>
                            {t.timestamp ? timeAgo(t.timestamp) : "—"}
                        </span>
                    </div>
                ))}

                {traces && traces.length === 0 && (
                    <div
                        style={{
                            padding: 40,
                            textAlign: "center",
                            color: "#475569",
                            fontSize: 14,
                        }}
                    >
                        No traces yet. Start your agent with{" "}
                        <code
                            style={{
                                background: "#1e293b",
                                padding: "2px 6px",
                                borderRadius: 4,
                            }}
                        >
                            @tracer.watch()
                        </code>{" "}
                        to see data here.
                    </div>
                )}
            </div>
        </div>
    );
}
