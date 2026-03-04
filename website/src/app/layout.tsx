import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "AegisTrace — AI Agent Observability & Audit SDK",
    description:
        "Local-first, privacy-preserving flight data recorder for AI agents. " +
        "Zero cloud. Zero telemetry. Complete audit trail.",
    keywords: [
        "AI agent observability",
        "AI audit",
        "LangChain tracing",
        "AI safety",
        "agent monitoring",
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
