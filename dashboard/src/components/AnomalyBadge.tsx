import { getAnomalyLevel } from "../types";

const colors: Record<string, { bg: string; fg: string; label: string }> = {
    clean: { bg: "rgba(34,197,94,.15)", fg: "#22c55e", label: "CLEAN" },
    flagged: { bg: "rgba(234,179,8,.15)", fg: "#eab308", label: "FLAGGED" },
    high: { bg: "rgba(249,115,22,.15)", fg: "#f97316", label: "HIGH" },
    critical: { bg: "rgba(239,68,68,.15)", fg: "#ef4444", label: "CRITICAL" },
};

export default function AnomalyBadge({ score }: { score: number }) {
    const level = getAnomalyLevel(score);
    const c = colors[level];

    return (
        <span
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "3px 10px",
                borderRadius: 20,
                background: c.bg,
                color: c.fg,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: ".5px",
            }}
        >
            <span
                style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: c.fg,
                    boxShadow: `0 0 6px ${c.fg}`,
                }}
            />
            {score.toFixed(2)} {c.label}
        </span>
    );
}
