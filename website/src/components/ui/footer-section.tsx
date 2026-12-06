import Link from "next/link"
import { LogoMark } from "@/components/ui/logo"

const COLUMNS = [
    {
        title: "Product",
        links: [
            { label: "Features", href: "/features" },
            { label: "Pricing", href: "/pricing" },
            { label: "Changelog", href: "/changelog" },
            { label: "Waitlist", href: "/waitlist" },
        ],
    },
    {
        title: "Developers",
        links: [
            { label: "Docs", href: "/docs" },
            { label: "Quick start", href: "/docs#quick-start" },
            { label: "Engine API", href: "/docs#engine-api" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy", href: "/privacy" },
            { label: "Terms", href: "/terms" },
        ],
    },
]

export function Footerdemo() {
    return (
        <footer className="bg-[var(--ink)] text-[var(--stone)]">
            <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
                <div>
                    <div className="flex items-center gap-2">
                        <LogoMark />
                        <span className="text-[15px] font-semibold tracking-[-0.02em]">AegisTrace</span>
                    </div>
                    <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#9e9d99]">
                        A flight recorder and kill switch for AI agents. Runs on your machine, keeps your traces there.
                    </p>
                </div>
                {COLUMNS.map((col) => (
                    <div key={col.title}>
                        <p className="text-[13px] text-[#9e9d99]">{col.title}</p>
                        <ul className="mt-4 space-y-1">
                            {col.links.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="inline-flex min-h-[32px] items-center text-[14px] text-[var(--stone)] transition-colors hover:text-white">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="mx-auto max-w-[1200px] border-t border-white/10 px-6 py-6 font-mono text-[12px] text-[#9e9d99]">
                © 2026 AegisTrace
            </div>
        </footer>
    )
}
