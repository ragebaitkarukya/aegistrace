"use client"

import Link from "next/link"
import { useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP)

type Props = { href: string; children: ReactNode; className?: string; variant?: "solid" | "outline" | "dark"; size?: "md" | "sm" }

const VARIANTS = {
    solid: "bg-[var(--blue)] text-white hover:bg-[#1d48b8]",
    outline: "border border-[var(--ink)]/20 text-[var(--ink)] hover:border-[var(--ink)]/50",
    dark: "bg-[var(--ink)] text-[var(--paper)] hover:bg-black",
}

/** A link styled as a button whose label rolls up and is replaced by a copy from below on hover. */
export function RollLink({ href, children, className = "", variant = "solid", size = "md" }: Props) {
    const root = useRef<HTMLAnchorElement>(null)

    const { contextSafe } = useGSAP({ scope: root })
    const roll = contextSafe((to: number) => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return
        gsap.to(root.current!.querySelectorAll("[data-roll]"), { yPercent: to, duration: 0.45, ease: "power3.out", overwrite: true })
    })

    return (
        <Link
            ref={root}
            href={href}
            onMouseEnter={() => roll(-100)}
            onMouseLeave={() => roll(0)}
            className={`press inline-flex items-center justify-center rounded-[6px] font-medium ${size === "md" ? "h-12 px-6 text-[15px]" : "h-9 px-4 text-[14px]"} ${VARIANTS[variant]} ${className}`}
        >
            <span className="relative block overflow-hidden leading-6">
                <span data-roll className="block">{children}</span>
                <span data-roll className="absolute inset-x-0 top-full block" aria-hidden="true">{children}</span>
            </span>
        </Link>
    )
}
