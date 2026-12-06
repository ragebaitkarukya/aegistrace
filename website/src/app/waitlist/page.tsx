import type { Metadata } from "next"
import Link from "next/link"
import { PageHeader, pageMain } from "@/components/site/page-header"
import { WaitlistForm } from "@/components/site/waitlist-form"

export const metadata: Metadata = {
    title: "Pro waitlist",
    description: "Get one email when the hosted Pro plan of AegisTrace opens.",
}

export default function WaitlistPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Pro waitlist" title="One email when Pro opens">
                <p>
                    Pro is the hosted version: one engine for your team, sign-in, and kill alerts in Slack. Leave your email and you&apos;ll hear from us once, with the date and the price.
                </p>
            </PageHeader>
            <section className="mx-auto max-w-[1200px] px-6 pb-32">
                <div className="enter" style={{ ["--i" as string]: 3 }}>
                    <WaitlistForm cta="Join the waitlist" />
                </div>
                <p className="mt-10 max-w-[480px] text-[14px] leading-relaxed text-[var(--muted)]">
                    Don&apos;t want to wait? The free version is the full product and runs on your machine today.{" "}
                    <Link href="/docs#quick-start" className="text-[var(--ink)] underline decoration-[var(--ink)]/25 underline-offset-4 hover:decoration-[var(--ink)]">
                        Start with the quick start
                    </Link>
                    .
                </p>
            </section>
        </main>
    )
}
