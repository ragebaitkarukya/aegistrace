import { useEffect, useRef } from "react";
import { useStore } from "../store";
import type { Trace, Alert } from "../types";

const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:8000";
const WS_URL = API_URL.replace(/^http/, "ws") + "/ws";

export function useWebSocket() {
    const wsRef = useRef<WebSocket | null>(null);
    const addTrace = useStore((s) => s.addTrace);
    const addAlert = useStore((s) => s.addAlert);
    const setConnected = useStore((s) => s.setConnected);

    useEffect(() => {
        let retryTimeout: ReturnType<typeof setTimeout>;

        function connect() {
            const ws = new WebSocket(WS_URL);
            wsRef.current = ws;

            ws.onopen = () => setConnected(true);

            ws.onclose = () => {
                setConnected(false);
                retryTimeout = setTimeout(connect, 3000);
            };

            ws.onerror = () => ws.close();

            ws.onmessage = (evt) => {
                try {
                    const msg = JSON.parse(evt.data);
                    if (msg.event === "trace_received") {
                        addTrace(msg.data as Trace);
                    } else if (msg.event === "alert_triggered") {
                        addAlert(msg.data as Alert);
                    }
                } catch {
                    /* ignore parse errors */
                }
            };
        }

        connect();

        return () => {
            clearTimeout(retryTimeout);
            wsRef.current?.close();
        };
    }, [addTrace, addAlert, setConnected]);
}
