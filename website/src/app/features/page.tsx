import { FeatureCard } from "@/components/ui/aegis-feature-card"
import {
    Eye, ShieldCheck, FileText, Zap, Lock, GitBranch,
    BarChart2, Terminal, Globe
} from "lucide-react"

const FEATURES = [
    {
        icon: <Eye className="w-4 h-4" />,
        title: "Full Cognitive Trace",
        description: "Captures every prompt received, reasoning chain, model used, and output produced. Nothing is hidden.",
    },
    {
        icon: <ShieldCheck className="w-4 h-4" />,
        title: "ML Anomaly Detection",
        description: "DistilBERT-based classifier trained to detect prompt injection, exfiltration, and shell injection in milliseconds.",
    },
    {
        icon: <Zap className="w-4 h-4" />,
        title: "Instant Kill Switch",
        description: "Stop a rogue agent mid-execution with one API call or one button click in the dashboard.",
    },
    {
        icon: <FileText className="w-4 h-4" />,
        title: "Compliance Reports",
        description: "Auto-generate SOC2, GDPR, and custom audit reports as cryptographically signed PDFs.",
    },
    {
        icon: <Lock className="w-4 h-4" />,
        title: "100% Local & Private",
        description: "Zero telemetry. Zero cloud. Your traces never leave your machine. Perfect for regulated industries.",
    },
    {
        icon: <GitBranch className="w-4 h-4" />,
        title: "Framework Agnostic",
        description: "Works with LangChain, AutoGen, CrewAI, and any Python-based agent via a two-line integration.",
    },
    {
        icon: <BarChart2 className="w-4 h-4" />,
        title: "Real-Time Dashboard",
        description: "Live WebSocket feed shows every trace as it arrives. Anomalies highlighted instantly.",
    },
    {
        icon: <Terminal className="w-4 h-4" />,
        title: "Developer First",
        description: "pip install aegistrace. Add one decorator. That is it. No YAML, no config files, no DevOps.",
    },
    {
        icon: <Globe className="w-4 h-4" />,
        title: "REST & WebSocket API",
        description: "Query traces, set thresholds, and manage agents programmatically via a fully documented API.",
    },
]

export default function FeaturesPage() {
    return (
        <main className="min-h-screen aegis-page-bg">
            <div className="max-w-5xl mx-auto px-6 py-24">
                <div className="text-center mb-20">
                    <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[rgb(var(--aegis-text-muted))] mb-3">
                        Everything Included
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-light text-[rgb(var(--aegis-text-primary))] mb-4">
                        Features
                    </h1>
                    <p className="text-lg text-[rgb(var(--aegis-text-muted))] max-w-xl mx-auto">
                        Every tool you need to understand and control your AI agents in production.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FEATURES.map((feature) => (
                        <FeatureCard
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            meteorCount={10}
                        />
                    ))}
                </div>
            </div>
        </main>
    )
}
