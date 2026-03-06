import Link from "next/link"
import { XCircle } from "lucide-react"

export default function CancelPage() {
    return (
        <main className="min-h-screen aegis-page-bg flex items-center justify-center">
            <div className="max-w-md mx-auto px-6 text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-6">
                    <XCircle className="w-8 h-8 text-amber-400" />
                </div>

                <h1 className="text-3xl font-light text-[rgb(var(--aegis-text-primary))] mb-3">
                    Payment Cancelled
                </h1>

                <p className="text-[rgb(var(--aegis-text-muted))] mb-8 leading-relaxed">
                    No worries — you weren&apos;t charged. You can start with the free tier
                    and upgrade anytime.
                </p>

                <div className="flex gap-3 justify-center">
                    <Link
                        href="/pricing"
                        className="h-9 px-4 rounded-lg text-[13.5px] font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-colors inline-flex items-center"
                    >
                        View Plans
                    </Link>
                    <Link
                        href="/"
                        className="h-9 px-4 rounded-lg text-[13.5px] font-medium border border-[rgb(var(--aegis-bg-border))] text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))] transition-colors inline-flex items-center"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </main>
    )
}
