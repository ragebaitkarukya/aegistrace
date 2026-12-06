import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Trace, Agent, AgentSummary, Alert } from "../types";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

/* ── Traces ─────────────────────────────────────────────────────── */

export function useTraces(agentId?: string, status?: string) {
    return useQuery<Trace[]>({
        queryKey: ["traces", agentId, status],
        queryFn: () =>
            api
                .get("/traces", { params: { agent_id: agentId, status } })
                .then((r) => r.data),
        refetchInterval: 5000,
    });
}

export function useTrace(traceId: string) {
    return useQuery<Trace>({
        queryKey: ["trace", traceId],
        queryFn: () => api.get(`/traces/${traceId}`).then((r) => r.data),
        enabled: !!traceId,
    });
}

/* ── Agents ─────────────────────────────────────────────────────── */

export function useAgents() {
    return useQuery<Agent[]>({
        queryKey: ["agents"],
        queryFn: () => api.get("/agents").then((r) => r.data),
        refetchInterval: 10000,
    });
}

export function useAgentSummary(agentId: string) {
    return useQuery<AgentSummary>({
        queryKey: ["agent", agentId],
        queryFn: () => api.get(`/agents/${agentId}/summary`).then((r) => r.data),
        enabled: !!agentId,
    });
}

/* ── Alerts ─────────────────────────────────────────────────────── */

export function useAlerts(severity?: string) {
    return useQuery<Alert[]>({
        queryKey: ["alerts", severity],
        queryFn: () =>
            api.get("/alerts", { params: { severity } }).then((r) => r.data),
        refetchInterval: 5000,
    });
}

export function useReviewAlert() {
    return useMutation({
        mutationFn: ({
            alertId,
            status,
        }: {
            alertId: string;
            status: string;
        }) => api.post(`/alerts/${alertId}/review`, { status }),
    });
}

/* ── Kill switch ────────────────────────────────────────────────── */

export function useKilled() {
    return useQuery({
        queryKey: ["killed"],
        queryFn: () =>
            api.get("/killed").then((r) => r.data.killed_agents as { agent_id: string; reason: string }[]),
        refetchInterval: 5000,
    });
}

export function useKillAgent() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({
            agentId,
            reason,
        }: {
            agentId: string;
            reason: string;
        }) => api.post(`/kill/${agentId}`, { reason }),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["killed"] }),
    });
}

export function useReviveAgent() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (agentId: string) => api.post(`/revive/${agentId}`),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["killed"] }),
    });
}

/* ── Reports ────────────────────────────────────────────────────── */

export function useGenerateReport() {
    return useMutation({
        mutationFn: (body: {
            agent_ids: string[];
            framework: string;
            start_date?: string;
            end_date?: string;
        }) => api.post("/reports/generate", body).then((r) => r.data),
    });
}

/* ── Health ──────────────────────────────────────────────────────── */

export function useHealth() {
    return useQuery({
        queryKey: ["health"],
        queryFn: () => api.get("/health").then((r) => r.data),
        refetchInterval: 15000,
    });
}
