import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar"
import { Footerdemo } from "@/components/ui/footer-section"

export const metadata: Metadata = {
    title: "AegisTrace — Local AI Agent Observability & Audit SDK",
    description:
        "Local-first, privacy-preserving flight data recorder for AI agents. " +
        "Capture every decision, detect anomalies, generate compliance reports. " +
        "Zero cloud. Zero telemetry.",
    keywords: [
        "AI agent observability",
        "AI audit trail",
        "LangChain tracing",
        "AI safety",
        "agent monitoring",
        "AI compliance",
        "local AI tools",
    ],
    authors: [{ name: "AegisTrace" }],
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://aegistrace.dev",
        siteName: "AegisTrace",
        title: "AegisTrace — Know What Your AI Agent Did",
        description:
            "Local-first observability for AI agents. Capture every decision, detect anomalies in real time, and generate compliance reports. 100% local, zero cloud.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "AegisTrace — AI Agent Observability",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AegisTrace — Know What Your AI Agent Did",
        description:
            "Local-first observability for AI agents. Zero cloud. Zero telemetry. Full audit trail.",
        images: ["/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body className="aegis-page-bg antialiased">
                <Navbar />
                {children}
                <Footerdemo />
            </body>
        </html>
    );
}
