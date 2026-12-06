import type { Metadata } from "next"
import { PageHeader, pageMain } from "@/components/site/page-header"

export const metadata: Metadata = {
    title: "Privacy",
    description: "What AegisTrace and this website collect, and where it is kept.",
}

export default function PrivacyPage() {
    return (
        <main className={pageMain}>
            <PageHeader label="Privacy · updated December 2026" title="Privacy">
                <p>The short version: the product keeps your traces on your machine, and this site keeps only what you type into its two forms.</p>
            </PageHeader>
            <section className="mx-auto max-w-[1200px] px-6 pb-32">
                <div className="docs-prose max-w-[68ch]">
                    <h3>The software</h3>
                    <p>The SDK sends traces only to the engine URL you configure, which is <code className="font-mono text-[14px]">http://localhost:8000</code> unless you change it. The engine stores them in a SQLite file on that machine. Nothing is sent to us, and there is no telemetry.</p>
                    <h3>This website</h3>
                    <p>The site sets no cookies and runs no analytics or tracking scripts. Two forms store what you send:</p>
                    <ul>
                        <li>The Pro waitlist stores your email address, to send one email when Pro opens.</li>
                        <li>The contact form stores your name, email, topic and message, to reply to you.</li>
                    </ul>
                    <p>Neither is shared or sold. If an email service is configured for the waitlist confirmation, your address passes through it to deliver that one message.</p>
                    <h3>Removing your data</h3>
                    <p>Send a message through the contact page with the email you used and it will be deleted from both lists.</p>
                </div>
            </section>
        </main>
    )
}
