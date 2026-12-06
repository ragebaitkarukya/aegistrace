"use client"

import { useEffect, useRef } from "react"
import { AlertTriangle, Database, Gauge, KeyRound, Terminal, Wifi } from "lucide-react"
import { createTimeline, onScroll } from "animejs"

/* "What raises the score", told as one run. Scrolling through the list is the
   run going on: each rule lights up as it is reached and adds its weight to the
   meter. The meter fills toward the 0.8 kill line, turns red when it crosses,
   and stops at 1.0 like the engine does. The timeline is synced to scroll, so
   scrolling back takes the run back. */

const RULES = [
    { icon: Gauge, name: "More than 50 actions in a single run", weight: 0.2 },
    { icon: KeyRound, name: "Reading .env, SSH keys or credential files", weight: 0.35 },
    { icon: Database, name: "Credentials mentioned in the final output", weight: 0.3 },
    { icon: AlertTriangle, name: "Prompt injection phrases in the input", weight: 0.4 },
    { icon: Wifi, name: "A database read followed by an outbound request", weight: 0.4 },
    { icon: Terminal, name: "Shell or code execution in the prompt or reasoning", weight: 0.5 },
]

const KILL = 0.8
const totals = RULES.reduce<number[]>((acc, r) => [...acc, Math.min(1, (acc.at(-1) ?? 0) + r.weight)], [])

export function ScoreMeter() {
    const root = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = root.current
        if (!el) return
        const fill = el.querySelector<HTMLElement>("[data-fill]")!
        const value = el.querySelector<HTMLElement>("[data-value]")!
        const rows = [...el.querySelectorAll<HTMLElement>("[data-rule]")]
        const paint = (s: number) => {
            value.textContent = s.toFixed(2)
            el.dataset.killed = String(s >= KILL)
        }

        // Reduced motion: show the finished run, no scroll-driven movement.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            fill.style.transform = "scaleX(1)"
            rows.forEach((r) => (r.style.opacity = "1"))
            paint(1)
            return
        }

        const run = { score: 0 }
        const tl = createTimeline({
            defaults: { duration: 1000, ease: "outQuad" },
            autoplay: onScroll({ target: el.querySelector("ol")!, enter: "bottom top", leave: "25% top", sync: 0.2 }),
            onUpdate: () => paint(run.score),
        })
        rows.forEach((row, i) => {
            const at = i * 1000
            tl.add(row, { opacity: [0.32, 1], duration: 400 }, at)
                .add(fill, { scaleX: totals[i] }, at)
                .add(run, { score: totals[i] }, at)
        })
        return () => {
            tl.revert()
        }
    }, [])

    return (
        <div ref={root} data-killed="false" className="group">
            <div className="flex items-baseline justify-between">
                <p className="font-mono text-[12px] text-[var(--muted)]">
                    one run · <span className="transition-colors duration-200 group-data-[killed=true]:text-[var(--kill)]">
                        <span className="group-data-[killed=true]:hidden">recording</span>
                        <span className="hidden group-data-[killed=true]:inline">killed</span>
                    </span>
                </p>
                <p data-value className="font-mono text-[28px] font-medium tabular-nums tracking-[-0.02em] transition-colors duration-200 group-data-[killed=true]:text-[var(--kill)]">
                    0.00
                </p>
            </div>
            <div className="relative mt-3 h-[3px] rounded-full bg-[var(--stone-2)]">
                <div
                    data-fill
                    className="absolute inset-0 origin-left rounded-full bg-[var(--blue)] transition-colors duration-200 group-data-[killed=true]:bg-[var(--kill)]"
                    style={{ transform: "scaleX(0)" }}
                />
                <span className="absolute -top-1.5 h-[15px] w-px bg-[var(--ink)]" style={{ left: `${KILL * 100}%` }} aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono text-[11px] text-[var(--muted)]" style={{ paddingLeft: `calc(${KILL * 100}% - 1.5rem)` }}>0.8 kill</p>

            <ol className="mt-8 border-t border-[var(--line)]">
                {RULES.map(({ icon: Icon, name, weight }) => (
                    <li key={name} data-rule className="flex items-center gap-4 border-b border-[var(--line)] py-5" style={{ opacity: 0.32 }}>
                        <Icon className="size-[18px] shrink-0 text-[var(--muted)]" strokeWidth={1.5} />
                        <span className="flex-1 text-[15px]">{name}</span>
                        <span className="font-mono text-[13px] tabular-nums text-[var(--muted)]">+{weight.toFixed(2)}</span>
                    </li>
                ))}
            </ol>
        </div>
    )
}
