"use client"

import { useEffect, useRef } from "react"
import { animate, createTimeline, stagger, svg } from "animejs"

const KEY = "aegistrace-preloaded"

/* First visit in a session: the logo's recorder box draws itself, the three
   steps of a run rise inside it while a score counts from 0.00 to 1.00 (red
   past the 0.80 kill line), then the cover lifts like a lid to show the page.
   Later visits, and visitors without JavaScript, never see it; reduced motion
   gets a short fade. The inline script in the layout marks a seen session
   before first paint, so the cover never flashes. */
export function Preloader() {
    const root = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = root.current
        const html = document.documentElement
        if (!el || html.dataset.preloaded) return
        html.style.overflow = "hidden"
        const done = () => {
            html.style.overflow = ""
            html.dataset.preloaded = "1"
            try {
                sessionStorage.setItem(KEY, "1")
            } catch {}
        }
        const loaded = () => (document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true })))

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const a = animate(el, { opacity: [1, 0], duration: 300, delay: 300, ease: "out(2)", onComplete: done })
            return () => {
                a.revert()
            }
        }

        const score = { v: 0 }
        const num = el.querySelector<HTMLElement>("[data-score]")!
        const bars = el.querySelectorAll<SVGRectElement>("[data-step]")
        const [outline] = svg.createDrawable(el.querySelector("[data-outline]")!)

        const tl = createTimeline({ defaults: { ease: "outExpo" }, autoplay: false })
            .add(outline, { draw: ["0 0", "0 1"], duration: 700, ease: "inOutQuart" }, 0)
            .add(bars, { scaleY: [0, 1], duration: 600, delay: stagger(140) }, 350)
            .add(
                score,
                {
                    v: 1,
                    duration: 900,
                    ease: "inOutQuad",
                    onUpdate: () => {
                        num.textContent = score.v.toFixed(2)
                        el.dataset.killed = String(score.v >= 0.8)
                    },
                },
                300,
            )
        tl.play()

        let exit: ReturnType<typeof animate> | undefined
        Promise.all([tl.then(() => undefined), loaded()]).then(() => {
            exit = animate(el, { translateY: ["0%", "-100%"], duration: 750, delay: 120, ease: "inOutQuart", onComplete: done })
        })
        return () => {
            tl.revert()
            exit?.revert()
            html.style.overflow = ""
        }
    }, [])

    return (
        <div ref={root} className="preloader group fixed inset-0 z-[100] flex items-center justify-center bg-[var(--stone)]" data-killed="false" aria-hidden="true">
            <div className="flex flex-col items-center">
                <svg viewBox="0 0 24 24" fill="none" className="size-20 text-[var(--ink)]">
                    <path
                        data-outline
                        d="M14 6H6a3.5 3.5 0 0 0-3.5 3.5v7A3.5 3.5 0 0 0 6 20h12a3.5 3.5 0 0 0 3.5-3.5v-7A3.5 3.5 0 0 0 19.5 7"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                    />
                    {[
                        [6, 14.5, 2.5],
                        [10.5, 12, 5],
                        [15, 2.5, 14.5],
                    ].map(([x, y, h], i) => (
                        <rect
                            key={x}
                            data-step
                            x={x}
                            y={y}
                            width="3"
                            height={h}
                            rx="1"
                            className={i === 2 ? "fill-current transition-colors duration-200 group-data-[killed=true]:fill-[var(--kill)]" : "fill-current"}
                            style={{ transformBox: "fill-box", transformOrigin: "bottom", transform: "scaleY(0)" }}
                        />
                    ))}
                </svg>
                <p className="mt-6 font-mono text-[13px] tabular-nums text-[var(--muted)] transition-colors duration-200 group-data-[killed=true]:text-[var(--kill)]">
                    <span data-score>0.00</span>
                </p>
            </div>
        </div>
    )
}
