"use client"

import { useEffect, useState } from "react"

/** The docs table of contents; the section under the middle of the screen is marked. */
export function DocsNav({ items }: { items: { id: string; label: string }[] }) {
    const [active, setActive] = useState(items[0]?.id)

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-30% 0px -65% 0px" },
        )
        items.forEach(({ id }) => {
            const el = document.getElementById(id)
            if (el) io.observe(el)
        })
        return () => io.disconnect()
    }, [items])

    return (
        <nav aria-label="On this page" className="sticky top-24">
            <p className="font-mono text-[12px] text-[var(--muted)]">On this page</p>
            <ul className="mt-4 border-l border-[var(--line)]">
                {items.map(({ id, label }) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            aria-current={active === id ? "location" : undefined}
                            className={`-ml-px block border-l py-1.5 pl-4 text-[14px] transition-colors duration-150 ${active === id ? "border-[var(--ink)] text-[var(--ink)]" : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"}`}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
