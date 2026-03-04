import { create } from "zustand";
import type { Trace, Alert } from "../types";

interface AStore {
    /* Real-time traces (newest first, capped at 200) */
    traces: Trace[];
    addTrace: (t: Trace) => void;

    /* Active alerts */
    alerts: Alert[];
    addAlert: (a: Alert) => void;
    markReviewed: (alertId: string) => void;

    /* WebSocket connected? */
    connected: boolean;
    setConnected: (v: boolean) => void;
}

export const useStore = create<AStore>((set) => ({
    traces: [],
    addTrace: (t) =>
        set((s) => ({
            traces: [t, ...s.traces].slice(0, 200),
        })),

    alerts: [],
    addAlert: (a) => set((s) => ({ alerts: [a, ...s.alerts] })),
    markReviewed: (id) =>
        set((s) => ({
            alerts: s.alerts.map((a) =>
                a.alert_id === id ? { ...a, status: "reviewed" as const } : a
            ),
        })),

    connected: false,
    setConnected: (v) => set({ connected: v }),
}));
