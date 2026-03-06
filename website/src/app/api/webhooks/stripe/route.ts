import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || "";

export async function POST(request: NextRequest) {
    const body = await request.text();
    const sig = request.headers.get("stripe-signature");

    let event: Stripe.Event;

    try {
        if (WEBHOOK_SECRET && sig) {
            event = stripe.webhooks.constructEvent(body, sig, WEBHOOK_SECRET);
        } else {
            // In development without webhook secret, parse directly
            event = JSON.parse(body) as Stripe.Event;
        }
    } catch (err) {
        console.error("Webhook signature verification failed:", err);
        return NextResponse.json(
            { error: "Webhook signature verification failed" },
            { status: 400 }
        );
    }

    switch (event.type) {
        case "checkout.session.completed": {
            const session = event.data.object as Stripe.Checkout.Session;
            const customerEmail = session.customer_details?.email;
            const plan = session.metadata?.plan;

            console.log(`✅ Payment successful! Email: ${customerEmail}, Plan: ${plan}`);

            // TODO: When you have a user database:
            // 1. Create or update user record with paid status
            // 2. Send welcome email via Resend
            // 3. Provision the plan (set limits, etc.)

            break;
        }

        case "customer.subscription.deleted": {
            const subscription = event.data.object as Stripe.Subscription;
            console.log(`⚠️ Subscription cancelled: ${subscription.id}`);

            // TODO: Downgrade user to free plan
            break;
        }

        case "invoice.payment_failed": {
            const invoice = event.data.object as Stripe.Invoice;
            console.log(`❌ Payment failed for invoice: ${invoice.id}`);

            // TODO: Notify user about failed payment
            break;
        }

        default:
            console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
}
