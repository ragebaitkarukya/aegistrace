"use client"

import { useEffect } from "react"
import { animate, stagger, utils } from "animejs"

/* Plays the hero's trace once on load, as the engine would have seen it:
   rows arrive one by one, each score bar and number fills in, and when the
   last call pushes the run past 0.8 the "killed" badge and the verdict land.
   Without JavaScript, or with reduced motion, the finished trace is shown. */
export function TracePlayback({ target }: { target: string }) {
    useEffect(() => {
        const root = document.getElementById(target)
        if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const rows = utils.$(`#${target} [data-row]`)
        const bars = utils.$(`#${target} [data-bar]`)
        const nums = utils.$(`#${target} [data-num]`)
        const late = utils.$(`#${target} [data-late]`)
        const start = 700
        const gap = 260

        const anims = [
            animate(rows, { opacity: [0, 1], translateY: [6, 0], duration: 500, delay: stagger(gap, { start }), ease: "outExpo" }),
            animate(bars, { scaleX: { from: 0, to: (el: unknown) => Number((el as HTMLElement).dataset.bar) }, duration: 700, delay: stagger(gap, { start: start + 120 }), ease: "outExpo" }),
            ...nums.map((el, i) => {
                const to = Number((el as HTMLElement).dataset.num)
                const n = { v: 0 }
                return animate(n, {
                    v: to,
                    duration: 700,
                    delay: start + 120 + i * gap,
                    ease: "outExpo",
                    onUpdate: () => (el.textContent = n.v.toFixed(2)),
                })
            }),
            animate(late, { opacity: [0, 1], scale: [0.96, 1], duration: 400, delay: start + 120 + (rows.length - 1) * gap + 500, ease: "outExpo" }),
        ]
        return () => anims.forEach((a) => a.revert())
    }, [target])

    return null
}
