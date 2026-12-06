import Link from "next/link"

/** The recorder box from the front: three steps of a run, the last one breaking through the lid. */
export function LogoMark({ className = "size-6" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
            <path d="M14 6H6a3.5 3.5 0 0 0-3.5 3.5v7A3.5 3.5 0 0 0 6 20h12a3.5 3.5 0 0 0 3.5-3.5v-7A3.5 3.5 0 0 0 19.5 7"
                stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            <rect x="6" y="14.5" width="3" height="2.5" rx="1" fill="currentColor" />
            <rect x="10.5" y="12" width="3" height="5" rx="1" fill="currentColor" />
            <rect x="15" y="2.5" width="3" height="14.5" rx="1" fill="currentColor" />
        </svg>
    )
}

export function Logo() {
    return (
        <Link href="/" className="flex items-center gap-2 text-[var(--ink)]" aria-label="AegisTrace home">
            <LogoMark />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">AegisTrace</span>
        </Link>
    )
}
