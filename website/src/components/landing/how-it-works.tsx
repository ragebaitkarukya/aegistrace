"use client"

import { useEffect, useRef, useState } from "react"
import { animate, onScroll } from "animejs"
import { HairlineFigure, type FigureHandle, type FigureName } from "./hairline-figure"
import { RevealText } from "@/components/motion/reveal-text"

const STEPS = [
    {
        title: "Record",
        body: "Wrap the function that runs your agent. The SDK stacks the prompt, each reasoning step and every tool call into one trace, newest on top, and posts it to the engine on localhost when the run ends.",
    },
    {
        title: "Score",
        body: "The engine checks the trace against nine rules: shell commands, credential files, a database read followed by an outbound call, and so on. Each one adds to a score between 0 and 1.",
    },
    {
        title: "Block",
        body: "At 0.8 the agent goes on the kill list. Its next call raises AgentKilledException before your code runs, and stays blocked until someone revives it from the dashboard.",
    },
]

const FIGURES: FigureName[] = ["ledger", "gauge", "breakers"]

/* Each step owns a third of the scroll. Inside it, the first and last tenth
   hold still so a step settles before the next one takes over. */
const hold = (q: number) => Math.min(Math.max((q - 0.1) / 0.8, 0), 1)

export function HowItWorks() {
    const [active, setActive] = useState(0)
    const track = useRef<HTMLDivElement>(null)
    const fills = useRef<(HTMLSpanElement | null)[]>([])
    const desk = useRef<(FigureHandle | null)[]>([])
    const phone = useRef<(FigureHandle | null)[]>([])
    const phoneItems = useRef<(HTMLLIElement | null)[]>([])

    // Desktop: one scroll-synced timeline for the whole pinned section.
    useEffect(() => {
        const el = track.current
        if (!el) return
        const run = { p: 0 }
        let step = 0
        const anim = animate(run, {
            p: [0, 1],
            ease: "linear",
            duration: 3000,
            autoplay: onScroll({ target: el, enter: "top top", leave: "bottom bottom", sync: 0.12 }),
            onUpdate: () => {
                const p = run.p * 3
                const next = Math.min(2, Math.floor(p))
                if (next !== step) {
                    step = next
                    setActive(next)
                }
                fills.current.forEach((f, i) => f && (f.style.transform = `scaleY(${Math.min(Math.max(p - i, 0), 1)})`))
                desk.current[next]?.drive(hold(p - next))
            },
        })
        return () => {
            anim.revert()
        }
    }, [])

    // Phones and tablets: each figure follows its own pass through the screen.
    useEffect(() => {
        const anims = phoneItems.current.map((li, i) => {
            if (!li) return null
            const run = { q: 0 }
            return animate(run, {
                q: [0, 1],
                ease: "linear",
                duration: 1000,
                autoplay: onScroll({ target: li, enter: "bottom top", leave: "top bottom", sync: 0.15 }),
                onUpdate: () => phone.current[i]?.drive(hold(run.q)),
            })
        })
        return () => anims.forEach((a) => a?.revert())
    }, [])

    return (
        <section id="how" aria-labelledby="how-title" className="relative border-t border-[var(--line)]">
            {/* Desktop: the section holds for five screens while the three steps play out. */}
            <div ref={track} className="relative hidden lg:block" style={{ height: "500vh" }}>
                <div className="sticky top-0 flex h-screen items-center">
                    <div className="mx-auto grid w-full max-w-[1200px] grid-cols-12 gap-6 px-6 pt-16">
                        <div className="col-span-5">
                            <RevealText id="how-title" className="text-[40px] font-medium leading-[1.1] tracking-[-0.035em]">How a run gets recorded</RevealText>
                            <ol className="mt-10 space-y-2">
                                {STEPS.map((s, i) => (
                                    <li key={s.title} className="relative py-3 pl-5">
                                        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[2px] bg-[var(--line)]" />
                                        <span
                                            aria-hidden="true"
                                            ref={(el) => { fills.current[i] = el }}
                                            className="absolute inset-y-0 left-0 w-[2px] origin-top bg-[var(--blue)]"
                                            style={{ transform: "scaleY(0)" }}
                                        />
                                        <div className={`transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-45"}`}>
                                            <p className="font-mono text-[12px] text-[var(--muted)]">0{i + 1}</p>
                                            <h3 className="mt-1 text-[20px] font-medium">{s.title}</h3>
                                            <p className={`mt-2 max-w-sm text-[15px] leading-relaxed text-[var(--muted)] ${active === i ? "" : "line-clamp-1"}`}>{s.body}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div className="relative col-span-6 col-start-7 aspect-[5/4]">
                            {FIGURES.map((name, i) => (
                                <div
                                    key={name}
                                    aria-hidden={active !== i}
                                    className={`absolute inset-0 flex items-center justify-center p-10 transition-[opacity,transform,filter] duration-500 ease-[var(--ease-out)] ${active === i ? "scale-100 opacity-100 blur-0" : "pointer-events-none scale-[0.97] opacity-0 blur-[2px]"}`}
                                >
                                    <div className="w-full">
                                        <HairlineFigure name={name} scale={1.3} ref={(h) => { desk.current[i] = h }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Phones and tablets: the same three steps, stacked. */}
            <div className="mx-auto max-w-[1200px] px-6 py-20 lg:hidden">
                <RevealText className="text-[32px] font-medium leading-[1.1] tracking-[-0.035em]">How a run gets recorded</RevealText>
                <ol className="mt-10 space-y-12">
                    {STEPS.map((s, i) => (
                        <li key={s.title} ref={(el) => { phoneItems.current[i] = el }}>
                            <p className="font-mono text-[12px] text-[var(--muted)]">0{i + 1}</p>
                            <h3 className="mt-1 text-[20px] font-medium">{s.title}</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{s.body}</p>
                            <div className="mt-6">
                                <HairlineFigure name={FIGURES[i]} ref={(h) => { phone.current[i] = h }} />
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
