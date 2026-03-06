"use client"
import { AegisPricingPage, PricingCardProps } from "@/components/ui/aegis-pricing"

const PLANS: (PricingCardProps & { checkoutPlan?: string })[] = [
    {
        planName: "Free",
        description: "Start monitoring your agents with zero commitment.",
        price: "0",
        features: [
            "Up to 1,000 traces / month",
            "7-day trace history",
            "Basic anomaly scoring",
            "LangChain integration",
            "Community support",
        ],
        buttonText: "Get Started Free",
        buttonVariant: "secondary",
        isPopular: false,
    },
    {
        planName: "Pro",
        description: "Everything you need for production AI agents.",
        price: "49",
        features: [
            "Unlimited traces",
            "90-day history",
            "Full anomaly detection",
            "One-click kill switch",
            "Compliance PDF reports",
            "Email & Slack alerts",
            "Up to 10 agents",
        ],
        buttonText: "Start Pro Trial",
        buttonVariant: "primary",
        isPopular: true,
        checkoutPlan: "pro",
    },
    {
        planName: "Business",
        description: "For teams running AI at scale.",
        price: "299",
        features: [
            "Everything in Pro",
            "Unlimited agents",
            "365-day history",
            "Custom thresholds",
            "SOC2 + GDPR templates",
            "Dedicated support",
            "SLA guarantee",
        ],
        buttonText: "Contact Sales",
        buttonVariant: "primary",
        isPopular: false,
        checkoutPlan: "business",
    },
]

async function handleCheckout(plan: string) {
    try {
        const res = await fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ plan }),
        })
        const data = await res.json()
        if (data.url) {
            window.location.href = data.url
        } else {
            console.error("Checkout error:", data.error)
            alert("Checkout is not available yet. Please try again later.")
        }
    } catch (err) {
        console.error("Checkout error:", err)
        alert("Checkout is not available yet. Please try again later.")
    }
}

export default function PricingPage() {
    return (
        <AegisPricingPage
            title={<>Simple, <span className="text-cyan-400">Transparent</span> Pricing</>}
            subtitle="Start free. Scale when you need to. No credit card required."
            plans={PLANS}
            showAnimatedBackground={true}
        />
    )
}
