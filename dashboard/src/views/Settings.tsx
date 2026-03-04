import { useHealth } from "../hooks/useApi";
import { useStore } from "../store";
import { Settings as SettingsIcon } from "lucide-react";

export default function SettingsView() {
    const { data: health } = useHealth();
    const connected = useStore((s) => s.connected);

    return (
        <div style={{ maxWidth: 600 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
                <SettingsIcon size={22} style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }} />
                Settings
            </h2>

            {/* Engine Connection */}
            <div style={{ background: "#111633", borderRadius: 12, border: "1px solid #1e293b", padding: 24, marginBottom: 16 }}>
                <h3 style={{ margin: "0 0 16px", fontSize: 15, color: "#a5b4fc" }}>Engine Connection</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, fontSize: 13 }}>
                    <div>
                        <span style={{ color: "#64748b" }}>URL</span>
                        <p style={{ margin: "4px 0 0", color: "#e2e8f0", fontFamily: "monospace" }}>http://localhost:8000</p>
                    </div>
                    <div>
                        <span style={{ color: "#64748b" }}>Status</span>
                        <p style={{ margin: "4px 0 0", color: connected ? "#22c55e" : "#ef4444", fontWeight: 600 }}>
                            {connected ? "● Connected" : "● Disconnected"}
                        </p>
                    </div>
                    <div>
                        <span style={{ color: "#64748b" }}>Version</span>
                        <p style={{ margin: "4px 0 0", color: "#e2e8f0" }}>{health?.version || "—"}</p>
                    </div>
                    <div>
                        <span style={{ color: "#64748b" }}>Traces Stored</span>
                        <p style={{ margin: "4px 0 0", color: "#e2e8f0" }}>{health?.traces_stored ?? "—"}</p>
                    </div>
                </div>
            </div>

            {/* Thresholds */}
            <div style={{ background: "#111633", borderRadius: 12, border: "1px solid #1e293b", padding: 24, marginBottom: 16 }}>
                <h3 style={{ margin: "0 0 16px", fontSize: 15, color: "#fbbf24" }}>Alert Thresholds</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, fontSize: 13 }}>
                    <div>
                        <span style={{ color: "#64748b" }}>Warning</span>
                        <p style={{ margin: "4px 0 0", color: "#eab308", fontSize: 18, fontWeight: 700 }}>0.3</p>
                    </div>
                    <div>
                        <span style={{ color: "#64748b" }}>High</span>
                        <p style={{ margin: "4px 0 0", color: "#f97316", fontSize: 18, fontWeight: 700 }}>0.6</p>
                    </div>
                    <div>
                        <span style={{ color: "#64748b" }}>Kill</span>
                        <p style={{ margin: "4px 0 0", color: "#ef4444", fontSize: 18, fontWeight: 700 }}>
                            {health?.kill_threshold ?? 0.8}
                        </p>
                    </div>
                </div>
            </div>

            {/* About */}
            <div style={{ background: "#111633", borderRadius: 12, border: "1px solid #1e293b", padding: 24 }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 15, color: "#94a3b8" }}>About AegisTrace</h3>
                <p style={{ color: "#64748b", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                    Local-first AI agent observability and audit platform.<br />
                    Zero cloud · Zero telemetry · Your data never leaves your machine.
                </p>
            </div>
        </div>
    );
}
