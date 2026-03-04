import {
    Activity,
    Bot,
    AlertTriangle,
    FileText,
    Settings,
    Wifi,
    WifiOff,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useStore } from "../store";
import { useHealth } from "../hooks/useApi";

const nav = [
    { to: "/", icon: Activity, label: "Live Feed" },
    { to: "/agents", icon: Bot, label: "Agents" },
    { to: "/alerts", icon: AlertTriangle, label: "Alerts" },
    { to: "/reports", icon: FileText, label: "Reports" },
    { to: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
    const connected = useStore((s) => s.connected);
    const alerts = useStore((s) => s.alerts);
    const newAlerts = alerts.filter((a) => a.status === "new").length;
    const { data: health } = useHealth();

    return (
        <aside
            style={{
                width: 220,
                background: "#0a0e1a",
                borderRight: "1px solid #1e293b",
                display: "flex",
                flexDirection: "column",
                padding: "20px 0",
                fontFamily: "'Inter', sans-serif",
            }}
        >
            {/* Logo */}
            <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #1e293b" }}>
                <h1
                    style={{
                        fontSize: 20,
                        fontWeight: 700,
                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        margin: 0,
                    }}
                >
                    ◈ AegisTrace
                </h1>
                <span style={{ fontSize: 11, color: "#64748b" }}>v0.1.0</span>
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: "16px 10px" }}>
                {nav.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        style={({ isActive }) => ({
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 12px",
                            borderRadius: 8,
                            color: isActive ? "#c4b5fd" : "#94a3b8",
                            background: isActive ? "rgba(99,102,241,.12)" : "transparent",
                            textDecoration: "none",
                            fontSize: 14,
                            fontWeight: isActive ? 600 : 400,
                            marginBottom: 4,
                            position: "relative",
                            transition: "all .15s",
                        })}
                    >
                        <Icon size={18} />
                        {label}
                        {label === "Alerts" && newAlerts > 0 && (
                            <span
                                style={{
                                    position: "absolute",
                                    right: 10,
                                    background: "#ef4444",
                                    color: "#fff",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    borderRadius: 10,
                                    padding: "1px 6px",
                                }}
                            >
                                {newAlerts}
                            </span>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Status */}
            <div
                style={{
                    padding: "12px 20px",
                    borderTop: "1px solid #1e293b",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 12,
                    color: "#64748b",
                }}
            >
                {connected ? (
                    <>
                        <Wifi size={14} color="#22c55e" />
                        <span style={{ color: "#22c55e" }}>Engine Connected</span>
                    </>
                ) : (
                    <>
                        <WifiOff size={14} color="#ef4444" />
                        <span style={{ color: "#ef4444" }}>Disconnected</span>
                    </>
                )}
            </div>

            {health && (
                <div style={{ padding: "0 20px 8px", fontSize: 11, color: "#475569" }}>
                    {health.traces_stored} traces stored
                </div>
            )}
        </aside>
    );
}
