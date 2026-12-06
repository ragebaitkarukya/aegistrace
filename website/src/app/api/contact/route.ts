import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const FILE = path.join(
    // Vercel's file system is read-only apart from /tmp, which does not last between deploys.
    // Locally the file sits in the website folder. For lasting storage on a host, connect a database here.
    process.env.VERCEL ? "/tmp" : process.cwd(),
    "messages.json",
)
const TOPICS = new Set(["question", "bug", "pro", "other"])

type Message = { name: string; email: string; topic: string; message: string; at: string }

async function read(): Promise<Message[]> {
    try {
        return JSON.parse(await fs.readFile(FILE, "utf-8"))
    } catch {
        return []
    }
}

/** Stores a contact message in website/messages.json. Nothing is sent anywhere. */
export async function POST(request: NextRequest) {
    const body = await request.json().catch(() => null)
    const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")
    const name = str(body?.name, 120)
    const email = str(body?.email, 254)
    const topic = TOPICS.has(body?.topic) ? body.topic : "other"
    const message = str(body?.message, 5000)

    if (!name || !message) return NextResponse.json({ error: "Name and message are required." }, { status: 400 })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "That email doesn't look right." }, { status: 400 })
    if (message.length < 10) return NextResponse.json({ error: "Say a little more, at least 10 characters." }, { status: 400 })

    try {
        const all = await read()
        all.push({ name, email, topic, message, at: new Date().toISOString() })
        await fs.writeFile(FILE, JSON.stringify(all, null, 2))
        return NextResponse.json({ ok: true })
    } catch (err) {
        console.error("Saving contact message failed:", err)
        return NextResponse.json({ error: "Couldn't save the message. Try again." }, { status: 500 })
    }
}
