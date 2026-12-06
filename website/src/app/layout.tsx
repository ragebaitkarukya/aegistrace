import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar"
import { Footerdemo } from "@/components/ui/footer-section"
import { SmoothScroll } from "@/components/motion/smooth-scroll"
import { Preloader } from "@/components/motion/preloader"

const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono" });

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#dfdedb",
}

export const metadata: Metadata = {
    title: { default: "AegisTrace: a flight recorder for AI agents", template: "%s · AegisTrace" },
    description:
        "Record every prompt, tool call and reasoning step your AI agent takes, score each run on your own machine, and block an agent that crosses the line.",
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
        url: "https://aegistrace.xyz",
        siteName: "AegisTrace",
        title: "AegisTrace: a flight recorder for AI agents",
        description:
            "Local-first observability for AI agents. Capture every decision, detect anomalies in real time, and generate compliance reports. 100% local, zero cloud.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "AegisTrace",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AegisTrace: a flight recorder for AI agents",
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
        <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
            <head>
                {/* Mark a session that has already seen the preloader before first paint. */}
                <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("aegistrace-preloaded"))document.documentElement.dataset.preloaded="1"}catch(e){}` }} />
            </head>
            <body className="aegis-page-bg font-sans antialiased">
                <Preloader />
                <SmoothScroll />
                <Navbar />
                {children}
                <Footerdemo />
            </body>
        </html>
    );
}
