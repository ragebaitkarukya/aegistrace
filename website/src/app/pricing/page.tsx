"use client"
import { PricingContainer } from "@/components/ui/pricing-container"
import { BackgroundGrid } from "@/components/ui/text-styles"

interface PricingPlan {
    name: string;
    monthlyPrice: number;
    yearlyPrice: number;
    features: string[];
    isPopular?: boolean;
    accent: string;
    rotation?: number;
}

const AEGISTRACE_PLANS: PricingPlan[] = [
    {
        name: "Free",
        monthlyPrice: 0,
        yearlyPrice: 0,
        features: [
            "Up to 1,000 traces/month",
            "7-day trace history",
            "Basic anomaly scoring",
            "LangChain integration",
            "Community support"
        ],
        isPopular: false,
        accent: "bg-slate-600",
        rotation: -2
    },
    {
        name: "Pro",
        monthlyPrice: 49,
        yearlyPrice: 490,
        features: [
            "Unlimited traces",
            "90-day history",
            "Full anomaly detection",
            "Agent kill switch",
            "Compliance PDF reports",
            "Email alerts",
            "3 agents monitored"
        ],
        isPopular: true,
        accent: "bg-violet-600",
        rotation: 1
    },
    {
        name: "Business",
        monthlyPrice: 299,
        yearlyPrice: 2990,
        features: [
            "Everything in Pro",
            "Unlimited agents",
            "365-day history",
            "Custom thresholds",
            "Slack webhooks",
            "SOC2 + GDPR templates",
            "Priority support"
        ],
        isPopular: false,
        accent: "bg-indigo-700",
        rotation: 2
    }
];

export default function PricingPage() {
    return (
        <main className="min-h-screen py-20 px-4 bg-gradient-to-br from-slate-900 via-black to-slate-800 relative overflow-hidden">
            <BackgroundGrid />
            <div className="relative z-10">
                <div className="text-center mb-8">
                    <p className="aegis-mono-label mb-3">
                        <span className="word-animate" data-delay="0">Choose</span>
                        <span className="word-animate" data-delay="200">your</span>
                        <span className="word-animate" data-delay="400">plan</span>
                    </p>
                </div>
                <PricingContainer
                    title="Simple, Transparent Pricing"
                    plans={AEGISTRACE_PLANS}
                />
            </div>
        </main>
    )
}
