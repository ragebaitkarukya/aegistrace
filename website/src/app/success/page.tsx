import Link from "next/link"
import { Shield, CheckCircle } from "lucide-react"

export default function SuccessPage() {
    return (
        <main className="min-h-screen aegis-page-bg flex items-center justify-center">
            <div className="max-w-md mx-auto px-6 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>

                <h1 className="text-3xl font-light text-[rgb(var(--aegis-text-primary))] mb-3">
                    Payment Successful!
                </h1>

                <p className="text-[rgb(var(--aegis-text-muted))] mb-8 leading-relaxed">
                    Welcome to AegisTrace Pro! Your account has been activated.
                    You now have access to all premium features.
                </p>

                <div className="aegis-card-bg p-5 mb-8 text-left">
                    <h3 className="text-sm font-semibold text-[rgb(var(--aegis-text-primary))] mb-3">
                        Next Steps
                    </h3>
                    <ol className="space-y-2.5 text-[13.5px] text-[rgb(var(--aegis-text-muted))]">
                        <li className="flex gap-2">
                            <span className="text-violet-400 font-mono shrink-0">1.</span>
                            Install the SDK: <code className="text-violet-400 font-mono">pip install aegistrace</code>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-violet-400 font-mono shrink-0">2.</span>
                            Add <code className="text-violet-400 font-mono">@tracer.watch()</code> to your agent
                        </li>
                        <li className="flex gap-2">
                            <span className="text-violet-400 font-mono shrink-0">3.</span>
                            Open the dashboard and start monitoring
                        </li>
                    </ol>
                </div>

                <div className="flex gap-3 justify-center">
                    <Link
                        href="/docs"
                        className="h-9 px-4 rounded-lg text-[13.5px] font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-colors inline-flex items-center"
                    >
                        Read the Docs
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
