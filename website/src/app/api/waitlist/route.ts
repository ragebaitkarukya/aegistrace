import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const WAITLIST_FILE = path.join(process.cwd(), "waitlist.json");

async function getWaitlist(): Promise<string[]> {
    try {
        const data = await fs.readFile(WAITLIST_FILE, "utf-8");
        return JSON.parse(data);
    } catch {
        return [];
    }
}

async function saveWaitlist(emails: string[]): Promise<void> {
    await fs.writeFile(WAITLIST_FILE, JSON.stringify(emails, null, 2));
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email } = body;

        if (!email || typeof email !== "string") {
            return NextResponse.json(
                { error: "Email is required" },
                { status: 400 }
            );
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: "Invalid email format" },
                { status: 400 }
            );
        }

        const waitlist = await getWaitlist();

        if (waitlist.includes(email.toLowerCase())) {
            return NextResponse.json(
                { message: "You're already on the waitlist!", count: waitlist.length },
                { status: 200 }
            );
        }

        waitlist.push(email.toLowerCase());
        await saveWaitlist(waitlist);

        // If Resend API key is configured, send confirmation email
        // TODO: Uncomment when RESEND_API_KEY is set in .env.local
        // const resendKey = process.env.RESEND_API_KEY;
        // if (resendKey && resendKey !== "your_resend_key_here") {
        //   const { Resend } = await import("resend");
        //   const resend = new Resend(resendKey);
        //   await resend.emails.send({
        //     from: "AegisTrace <noreply@aegistrace.xyz>",
        //     to: email,
        //     subject: "You're on the AegisTrace waitlist!",
        //     html: `<h2>Welcome to AegisTrace</h2><p>Thanks for joining! We'll let you know when we launch.</p>`,
        //   });
        // }

        return NextResponse.json(
            {
                message: "Successfully joined the waitlist!",
                count: waitlist.length,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Waitlist error:", error);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}

export async function GET() {
    const waitlist = await getWaitlist();
    return NextResponse.json({ count: waitlist.length });
}
