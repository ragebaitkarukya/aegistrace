"use client"

import { useEffect, useImperativeHandle, useRef, type Ref } from "react"

/* Hairline figures live in /public/hairline as plain scripts: kernel.js once,
   then one file per figure. Each figure file declares its helpers with a
   top-level `const { ... } = HL`, so loading two of them as <script> tags would
   clash. Instead each one is fetched and run in its own function scope, with
   `HL` and `hairline` passed in. */

export type FigureName = "ledger" | "gauge" | "breakers"

/* The path each figure's pointer travels as the page scrolls, in viewBox units
   (400 x 320). q = 0 is the first point, q = 1 the last.
   ledger: up the stack, from the first step of the run to the newest.
   gauge: round the dial from a clean 0.00, past the 0.8 kill line.
   breakers: along the row, ending on the tripped one. */
const SCROLL_PATHS: Record<FigureName, [number, number][]> = {
    ledger: [[200, 178], [200, 160], [200, 142], [200, 124], [200, 106]],
    gauge: [[80, 190], [84, 173], [105, 147], [151, 127], [192, 122], [258, 132], [294, 147], [309, 162]],
    breakers: [[139, 130], [185, 152], [230, 175], [276, 198], [230, 175]],
}

function pointOnPath(path: [number, number][], q: number): [number, number] {
    const t = Math.min(Math.max(q, 0), 1) * (path.length - 1)
    const i = Math.min(Math.floor(t), path.length - 2)
    const k = t - i
    return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k]
}

export type FigureHandle = { drive: (q: number) => void }

type Figure = {
    name: string
    range: [number, number, number]
    tour: ([number, number] | null)[] | null
    mount: (host: { stage: HTMLElement; svg: SVGSVGElement; read: HTMLElement }, value: number) => { destroy: () => void }
}

declare global {
    interface Window {
        HL?: any
        __hlKernel?: Promise<void>
        __hlFigures?: Record<string, Promise<Figure>>
    }
}

function loadKernel() {
    window.__hlKernel ??= new Promise<void>((resolve, reject) => {
        const s = document.createElement("script")
        s.src = "/hairline/kernel.js"
        s.onload = () => resolve()
        s.onerror = () => reject(new Error("hairline kernel failed to load"))
        document.head.appendChild(s)
    })
    return window.__hlKernel
}

function loadFigure(name: FigureName): Promise<Figure> {
    const cache = (window.__hlFigures ??= {})
    cache[name] ??= Promise.all([loadKernel(), fetch(`/hairline/${name}.js`).then((r) => r.text())]).then(
        ([, src]) =>
            new Promise<Figure>((resolve) => {
                new Function("HL", "hairline", src)(window.HL, resolve)
            }),
    )
    return cache[name]
}

/**
 * Mounts a figure. Left alone it walks its own tour while on screen. A parent
 * that passes `ref` drives it instead: drive(q) moves the figure's pointer to
 * point q of its scroll path. Either way a real cursor over the figure wins,
 * and when it leaves the figure goes back to where scroll put it.
 */
export function HairlineFigure({ name, scale = 1, ref }: { name: FigureName; scale?: number; ref?: Ref<FigureHandle> }) {
    const stageRef = useRef<HTMLDivElement>(null)
    const readRef = useRef<HTMLSpanElement>(null)
    const hand = useRef(false)
    const lastQ = useRef<number | null>(null)
    const driven = !!ref

    function send(q: number) {
        const stage = stageRef.current
        if (!stage || !stage.hasAttribute("data-hairline")) return
        const [x, y] = pointOnPath(SCROLL_PATHS[name], q)
        const r = stage.getBoundingClientRect()
        stage.dispatchEvent(
            new PointerEvent("pointermove", { clientX: r.left + (x / 400) * r.width, clientY: r.top + (y / 320) * r.height, pointerType: "mouse" }),
        )
    }

    useImperativeHandle(ref, () => ({
        drive(q: number) {
            lastQ.current = q
            if (!hand.current) send(q)
        },
    }))

    // A real cursor takes the figure; when it leaves, scroll gets it back.
    useEffect(() => {
        const stage = stageRef.current
        if (!stage) return
        const enter = (e: PointerEvent) => {
            if (e.isTrusted) hand.current = true
        }
        const leave = (e: PointerEvent) => {
            if (!e.isTrusted) return
            hand.current = false
            setTimeout(() => lastQ.current !== null && !hand.current && send(lastQ.current), 40)
        }
        stage.addEventListener("pointerenter", enter)
        stage.addEventListener("pointerleave", leave)
        return () => {
            stage.removeEventListener("pointerenter", enter)
            stage.removeEventListener("pointerleave", leave)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [name])

    useEffect(() => {
        let destroy: (() => void) | undefined
        let observer: IntersectionObserver | undefined
        let lap: { stop: () => void } | undefined
        let alive = true
        const stage = stageRef.current

        loadFigure(name)
            .then((fig) => {
                const read = readRef.current
                if (!alive || !stage || !read || !window.HL) return
                const HL = window.HL
                HL.inject(document)
                stage.setAttribute("data-hairline", fig.name)
                const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage)
                destroy = fig.mount({ stage, svg, read }, fig.range[1]).destroy

                // The figure moves on its own while visible; offscreen the tour stops so no frames are spent.
                if (lastQ.current !== null) send(lastQ.current)
                if (!driven && fig.tour && !HL.reducedMotion()) {
                    observer = new IntersectionObserver(([e]) => {
                        if (e.isIntersecting && !lap) lap = HL.tour(stage, fig.tour)
                        else if (!e.isIntersecting && lap) {
                            lap.stop()
                            lap = undefined
                        }
                    })
                    observer.observe(stage)
                }
            })
            .catch(() => {
                /* the panel keeps its frame; nothing else depends on the figure */
            })

        return () => {
            alive = false
            observer?.disconnect()
            lap?.stop()
            destroy?.()
            stage?.removeAttribute("data-hairline")
        }
    }, [name, driven])

    return (
        <div className="relative">
            <span ref={readRef} className="absolute right-0 top-0 z-10 font-mono text-[12px] text-[var(--muted)]" aria-live="polite">
                rest
            </span>
            <div
                ref={stageRef}
                className="w-full origin-center"
                style={{
                    transform: scale === 1 ? undefined : `scale(${scale})`,
                    ["--hl-plate" as string]: "var(--stone)",
                    ["--hl-hi" as string]: "#2456d6",
                    ["--hl-edge" as string]: "#8f8d86",
                    ["--hl-mid" as string]: "#b4b2ab",
                    ["--hl-lo" as string]: "#d3d2ce",
                }}
            />
        </div>
    )
}
