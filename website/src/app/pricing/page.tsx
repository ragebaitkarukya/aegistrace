import { ModernPricingPage, PricingCardProps } from "@/components/ui/animated-glassy-pricing";

const pricingPlans: PricingCardProps[] = [
    {
        planName: 'Free',
        description: 'Perfect for local execution and personal projects.',
        price: '0',
        features: ['1 User', '7 Days History', 'Community Support'],
        buttonText: 'Get Started',
        buttonVariant: 'secondary'
    },
    {
        planName: 'Pro',
        description: 'For power users needing deeper insights and retention.',
        price: '29',
        features: ['3 Users', '90 Days History', 'Priority Email Support', 'Custom Export'],
        buttonText: 'Get Pro',
        isPopular: true,
        buttonVariant: 'primary'
    },
    {
        planName: 'Business',
        description: 'For teams building enterprise AI applications.',
        price: '99',
        features: ['Unlimited Users', '1 Year History', 'Dedicated Support', 'Single Sign-On (SSO)'],
        buttonText: 'Contact Sales',
        buttonVariant: 'secondary'
    },
];

export default function Pricing() {
    return (
        <ModernPricingPage
            title={
                <>
                    Predictable <span className="text-cyan-400">Pricing</span> for Open Compute
                </>
            }
            subtitle="Start for free, then scale with us as your agent usage grows."
            plans={pricingPlans}
            showAnimatedBackground={true}
        />
    );
}
