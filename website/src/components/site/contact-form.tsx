"use client"

import { useState, type FormEvent } from "react"

type State = { kind: "idle" | "sending" | "done" | "error"; message?: string }

const field =
    "w-full rounded-[6px] border border-[var(--ink)]/20 bg-[var(--paper)] px-4 text-[16px] text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--ink)]/60"

/** Posts to /api/contact, which appends the message to website/messages.json. */
export function ContactForm() {
    const [state, setState] = useState<State>({ kind: "idle" })

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        const body = Object.fromEntries(new FormData(form))
        setState({ kind: "sending" })
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok) return setState({ kind: "error", message: data.error ?? "That didn't go through. Try again." })
            form.reset()
            setState({ kind: "done" })
        } catch {
            setState({ kind: "error", message: "Couldn't reach the server. Try again." })
        }
    }

    if (state.kind === "done") {
        return (
            <div role="status" className="rounded-[10px] border border-[var(--line)] bg-[var(--paper)] p-8">
                <p className="text-[18px] font-medium">Message received</p>
                <p className="mt-2 text-[15px] text-[var(--muted)]">It&apos;s saved and read by a person. Expect a reply within two working days.</p>
                <button type="button" onClick={() => setState({ kind: "idle" })} className="mt-6 text-[14px] underline decoration-[var(--ink)]/25 underline-offset-4 hover:decoration-[var(--ink)]">
                    Send another
                </button>
            </div>
        )
    }

    return (
        <form onSubmit={submit} className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="c-name" className="text-[13px] text-[var(--muted)]">Name</label>
                    <input id="c-name" name="name" required autoComplete="name" className={`${field} mt-2 h-12`} />
                </div>
                <div>
                    <label htmlFor="c-email" className="text-[13px] text-[var(--muted)]">Email</label>
                    <input id="c-email" name="email" type="email" required autoComplete="email" className={`${field} mt-2 h-12`} />
                </div>
            </div>
            <div>
                <label htmlFor="c-topic" className="text-[13px] text-[var(--muted)]">About</label>
                <select id="c-topic" name="topic" defaultValue="question" className={`${field} mt-2 h-12 appearance-none`}>
                    <option value="question">A question about setup</option>
                    <option value="bug">A bug or wrong score</option>
                    <option value="pro">Pro and team use</option>
                    <option value="other">Something else</option>
                </select>
            </div>
            <div>
                <label htmlFor="c-message" className="text-[13px] text-[var(--muted)]">Message</label>
                <textarea id="c-message" name="message" required minLength={10} rows={6} className={`${field} mt-2 py-3 leading-relaxed`} />
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <button
                    type="submit"
                    disabled={state.kind === "sending"}
                    className="press h-12 rounded-[6px] bg-[var(--ink)] px-6 text-[15px] font-medium text-[var(--paper)] hover:bg-black disabled:opacity-60"
                >
                    {state.kind === "sending" ? "Sending…" : "Send message"}
                </button>
                <p role="alert" className="text-[13px] text-[var(--kill)]">{state.kind === "error" ? state.message : ""}</p>
            </div>
        </form>
    )
}
