"use client"

import { useState, type FormEvent } from "react"

type State = { kind: "idle" | "sending" | "done" | "error"; message?: string }

/** Posts an email to /api/waitlist, which stores it in website/waitlist.json. */
export function WaitlistForm({ cta = "Join the waitlist", tone = "light" }: { cta?: string; tone?: "light" | "dark" }) {
    const [state, setState] = useState<State>({ kind: "idle" })

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const email = new FormData(e.currentTarget).get("email")
        setState({ kind: "sending" })
        try {
            const res = await fetch("/api/waitlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok) return setState({ kind: "error", message: data.error ?? "That didn't go through. Try again." })
            setState({ kind: "done", message: data.message ?? "You're on the list." })
        } catch {
            setState({ kind: "error", message: "Couldn't reach the server. Try again." })
        }
    }

    if (state.kind === "done") {
        return (
            <p role="status" className={`flex h-12 items-center font-mono text-[13px] ${tone === "dark" ? "text-[var(--stone)]" : "text-[var(--ink)]"}`}>
                {state.message} We&apos;ll email you once, when Pro opens.
            </p>
        )
    }

    const field =
        tone === "dark"
            ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-white/50"
            : "border-[var(--ink)]/20 bg-[var(--paper)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--ink)]/60"

    return (
        <form onSubmit={submit} className="w-full max-w-[440px]" noValidate={false}>
            <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="waitlist-email" className="sr-only">Email</label>
                <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={`h-12 min-w-0 flex-1 rounded-[6px] border px-4 text-[16px] outline-none transition-colors ${field}`}
                />
                <button
                    type="submit"
                    disabled={state.kind === "sending"}
                    className="press h-12 shrink-0 rounded-[6px] bg-[var(--blue)] px-5 text-[15px] font-medium text-white hover:bg-[#1d48b8] disabled:opacity-60"
                >
                    {state.kind === "sending" ? "Adding…" : cta}
                </button>
            </div>
            <p role="alert" className="mt-2 min-h-5 text-[13px] text-[var(--kill)]">{state.kind === "error" ? state.message : ""}</p>
        </form>
    )
}
