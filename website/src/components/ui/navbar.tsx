"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/ui/logo"
import { FlowButton } from "@/components/ui/flow-button"

const LINKS = [
    { label: "Features", href: "/features" },
    { label: "Docs", href: "/docs" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "/changelog" },
]

export function Navbar() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)

    useEffect(() => setOpen(false), [pathname])

    return (
        <header className="site-bar fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] border-b border-[var(--line)] bg-[var(--stone)]/85 backdrop-blur-md backdrop-saturate-150">
            <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
                <Logo />

                <ul className="hidden items-center gap-1 md:flex">
                    {LINKS.map((l) => (
                        <li key={l.href}>
                            <Link
                                href={l.href}
                                className={`rounded-md px-3 py-2 text-[14px] transition-colors hover:text-[var(--ink)] ${pathname.startsWith(l.href) ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}
                            >
                                {l.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="hidden items-center gap-4 md:flex">
                    <FlowButton href="/waitlist" variant="solid" color="var(--ink)" size="sm" arrow={false}>Join the Pro waitlist</FlowButton>
                </div>

                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    aria-label={open ? "Close menu" : "Open menu"}
                    className="press -mr-2 flex size-11 items-center justify-center rounded-md text-[var(--ink)] md:hidden"
                >
                    {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
                </button>
            </nav>

            {open && (
                <div className="border-t border-[var(--line)] bg-[var(--stone)] px-6 pb-6 md:hidden">
                    <ul className="py-2">
                        {LINKS.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="flex h-12 items-center text-[16px] text-[var(--ink)]">{l.label}</Link>
                            </li>
                        ))}
                    </ul>
                    <Link href="/waitlist" className="press flex h-12 w-full items-center justify-center rounded-[6px] bg-[var(--ink)] text-[15px] font-medium text-[var(--paper)]">
                        Join the Pro waitlist
                    </Link>
                </div>
            )}
        </header>
    )
}
