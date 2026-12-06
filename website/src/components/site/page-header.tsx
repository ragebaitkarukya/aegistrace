import type { ReactNode } from "react"
import { RevealText } from "@/components/motion/reveal-text"

/** The top of every inner page: a mono label, the title rising on load, one lead paragraph. */
export function PageHeader({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
    return (
        <header className="mx-auto max-w-[1200px] px-6 pb-16 pt-36 lg:pt-44">
            <p className="enter font-mono text-[12px] text-[var(--muted)]">{label}</p>
            <RevealText as="h1" on="load" delay={0.06} className="mt-5 max-w-[880px] text-[40px] font-medium leading-[1.05] tracking-[-0.045em] sm:text-[56px]">
                {title}
            </RevealText>
            {children ? (
                <div className="enter mt-6 max-w-[560px] text-[17px] leading-relaxed text-[var(--muted)]" style={{ ["--i" as string]: 2 }}>
                    {children}
                </div>
            ) : null}
        </header>
    )
}

export const pageMain = "min-h-screen bg-[var(--stone)] text-[var(--ink)]"
