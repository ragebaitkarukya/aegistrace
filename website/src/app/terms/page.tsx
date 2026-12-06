import type { Metadata } from "next"
import { PageHeader, pageMain } from "@/components/site/page-header"

export const metadata: Metadata = {
    title: "Terms",
    description: "The terms for using AegisTrace and this website.",
}

export default function TermsPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Terms · updated December 2026" title="Terms of use" />
            <section className="mx-auto max-w-[1200px] px-6 pb-32">
                <div className="docs-prose max-w-[68ch]">
                    <h3>The software</h3>
                    <p>AegisTrace is provided as is, without warranty of any kind. It is a monitoring aid, not a security guarantee: the scoring rules and the model can miss harmful behaviour and can flag harmless runs. Keep your own access controls in place, and don&apos;t rely on the kill list as the only thing standing between an agent and your data.</p>
                    <p>The engine API has no authentication. Running it on a network others can reach is your responsibility.</p>
                    <h3>This website</h3>
                    <p>Don&apos;t submit the forms with someone else&apos;s details or use them to send spam. Content on this site describes the software as it is at the time of writing; the docs and the changelog are kept up to date with it.</p>
                    <h3>Pro</h3>
                    <p>Pro isn&apos;t available yet. Joining the waitlist doesn&apos;t commit you to anything, and its terms will be published before it opens.</p>
                </div>
            </section>
        </main>
    )
}
