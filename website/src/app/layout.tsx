import type { Metadata } from "next";
import "./globals.css";
import { AegisTextStyles, MouseGradient, ClickRipples, WordAnimator } from "@/components/ui/text-styles"
import { Footerdemo } from "@/components/ui/footer-section"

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
        <html lang="en" className="dark">
            <body>
                <AegisTextStyles />
                <WordAnimator />
                <MouseGradient />
                <ClickRipples />
                {children}
                <Footerdemo />
            </body>
        </html>
    );
}
