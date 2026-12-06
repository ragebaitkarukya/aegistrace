import type { Metadata } from "next"
import { PageHeader, pageMain } from "@/components/site/page-header"
import { ContactForm } from "@/components/site/contact-form"

export const metadata: Metadata = {
    title: "Contact",
    description: "Ask a question about AegisTrace, report a bug or a wrong score, or ask about Pro.",
}

export default function ContactPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Contact" title="Ask a question or report a bug">
                <p>Messages go to a person, not a queue. Replies usually take a day or two.</p>
            </PageHeader>
            <section className="mx-auto grid max-w-[1200px] gap-12 px-6 pb-32 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-7">
                    <ContactForm />
                </div>
                <aside className="lg:col-span-4 lg:col-start-9">
                    <h2 className="text-[17px] font-medium">For a wrong score, include</h2>
                    <ul className="docs-prose mt-2 text-[15px] text-[var(--muted)]">
                        <li>the trace ID from the dashboard</li>
                        <li>the score you got and the one you expected</li>
                        <li>the reasons listed on the alert</li>
                        <li>your Python and SDK versions</li>
                    </ul>
                </aside>
            </section>
        </main>
    )
}
