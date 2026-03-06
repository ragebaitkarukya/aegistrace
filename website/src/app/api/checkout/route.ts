import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const PRICE_MAP: Record<string, string> = {
    // Update these with your actual Stripe Price IDs after creating products
    pro: process.env.STRIPE_PRO_PRICE_ID || "price_placeholder_pro",
    business: process.env.STRIPE_BUSINESS_PRICE_ID || "price_placeholder_business",
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { plan } = body;

        if (!plan || !PRICE_MAP[plan]) {
            return NextResponse.json(
                { error: "Invalid plan. Choose 'pro' or 'business'." },
                { status: 400 }
            );
        }

        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

        const session = await stripe.checkout.sessions.create({
            mode: "subscription",
            payment_method_types: ["card"],
            line_items: [
                {
                    price: PRICE_MAP[plan],
                    quantity: 1,
                },
            ],
            success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${siteUrl}/cancel`,
            metadata: {
                plan,
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error("Checkout error:", error);
        return NextResponse.json(
            { error: "Failed to create checkout session." },
            { status: 500 }
        );
    }
}
