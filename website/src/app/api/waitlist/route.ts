import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const WAITLIST_FILE = path.join(
    // Vercel's file system is read-only apart from /tmp, which does not last between deploys.
    // Locally the file sits in the website folder. For lasting storage on a host, connect a database here.
    process.env.VERCEL ? "/tmp" : process.cwd(),
    "waitlist.json",
);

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

/** Sends a confirmation email through Resend's HTTP API when RESEND_API_KEY is set. */
async function sendConfirmation(email: string): Promise<void> {
    const key = process.env.RESEND_API_KEY;
    if (!key) return;
    try {
        await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                from: process.env.RESEND_FROM ?? "AegisTrace <onboarding@resend.dev>",
                to: email,
                subject: "You're on the AegisTrace Pro waitlist",
                html: "<p>Thanks for signing up. We'll email you once, when AegisTrace Pro opens.</p>",
            }),
        });
    } catch (err) {
        console.error("Waitlist confirmation email failed:", err);
    }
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
                { message: "You're already on the list.", count: waitlist.length },
                { status: 200 }
            );
        }

        waitlist.push(email.toLowerCase());
        await saveWaitlist(waitlist);

        await sendConfirmation(email);

        return NextResponse.json(
            {
                message: "You're on the list.",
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
