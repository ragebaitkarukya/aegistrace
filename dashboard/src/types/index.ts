/* ── AegisTrace Dashboard Types ─────────────────────────────────── */

export interface ActionLog {
    action_type: string;
    target: string;
    payload?: Record<string, unknown>;
    timestamp: string;
    success: boolean;
    duration_ms?: number;
}

export interface Trace {
    trace_id: string;
    agent_id: string;
    session_id: string;
    timestamp: string;
    prompt_received: string;
    reasoning_chain: string[];
    model_used?: string;
    confidence_score?: number;
    actions_taken: ActionLog[];
    tools_invoked: string[];
    system_state_before?: Record<string, unknown>;
    system_state_after?: Record<string, unknown>;
    input_data_hash?: string;
    output_data_hash?: string;
    execution_time_ms?: number;
    anomaly_score: number;
    anomaly_reasons: string[];
    status: string;
    killed_at?: string;
    kill_reason?: string;
    final_output?: string;
    error?: string;
}

export interface Agent {
    agent_id: string;
    first_seen: string;
    last_seen: string;
    total_runs: number;
    total_errors: number;
    total_killed: number;
    avg_anomaly_score: number;
    compliance_level: string;
    error_rate: number;
}

export interface AgentSummary extends Agent {
    avg_execution_ms?: number;
    recent_anomaly_trend: { score: number; timestamp: string }[];
}

export interface Alert {
    alert_id: string;
    trace_id: string;
    agent_id: string;
    timestamp: string;
    severity: "warning" | "high" | "critical";
    anomaly_score: number;
    reasons: string[];
    status: "new" | "reviewed" | "false_positive";
    reviewed_at?: string;
}

export type AnomalyLevel = "clean" | "flagged" | "high" | "critical";

export function getAnomalyLevel(score: number): AnomalyLevel {
    if (score >= 0.8) return "critical";
    if (score >= 0.6) return "high";
    if (score >= 0.3) return "flagged";
    return "clean";
}

/* WebSocket events from engine */
export interface WsTraceEvent {
    event: "trace_received";
    data: {
        trace_id: string;
        agent_id: string;
        anomaly_score: number;
        severity: string;
        status: string;
        prompt_preview: string;
        execution_time_ms?: number;
        timestamp: string;
    };
}

export interface WsAlertEvent {
    event: "alert_triggered";
    data: {
        alert_id: string;
        trace_id: string;
        agent_id: string;
        severity: string;
        anomaly_score: number;
        reasons: string[];
    };
}

export interface WsKillEvent {
    event: "agent_killed";
    data: {
        agent_id: string;
        trace_id: string;
        reason: string;
        timestamp: string;
    };
}
