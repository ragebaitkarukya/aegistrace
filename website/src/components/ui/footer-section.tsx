"use client"
import React, { useState } from "react"
import Link from "next/link"
import { Shield, Twitter, Github, Linkedin, Send, ArrowUpRight } from "lucide-react"

const FOOTER_LINKS = {
    Product: [
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Changelog", href: "/changelog" },
        { label: "Roadmap", href: "/changelog" },
        { label: "Status", href: "#" },
    ],
    Developers: [
        { label: "Docs", href: "/docs" },
        { label: "Quick Start", href: "/docs" },
        { label: "API Reference", href: "/docs" },
        { label: "GitHub", href: "https://github.com/sad-bilota/aegistrace", external: true },
        { label: "PyPI Package", href: "https://pypi.org/project/aegistrace", external: true },
    ],
    Company: [
        { label: "About", href: "#" },
        { label: "Waitlist", href: "/waitlist" },
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Contact", href: "mailto:hello@aegistrace.xyz" },
    ],
}

const SOCIAL_LINKS = [
    { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
    { icon: Github, label: "GitHub", href: "https://github.com/sad-bilota/aegistrace" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
]

export function Footerdemo() {
    const [email, setEmail] = useState("")
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) return
        setSubmitted(true)
        setEmail("")
    }

    return (
        <footer className="border-t border-[rgb(var(--aegis-bg-border))] bg-[rgb(var(--aegis-bg-primary))]">
            <div className="max-w-5xl mx-auto px-6">

                {/* ── Main columns ── */}
                <div className="py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

                    {/* Brand column */}
                    <div className="flex flex-col gap-7">
                        <Link href="/" className="flex items-center gap-2.5 w-fit">
                            <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center shadow-md shadow-violet-600/30">
                                <Shield className="w-4 h-4 text-white" strokeWidth={2.5} />
                            </div>
                            <span className="font-semibold text-[15px] tracking-tight text-[rgb(var(--aegis-text-primary))]">
                                Aegis<span className="text-violet-500">Trace</span>
                            </span>
                        </Link>

                        <p className="text-[13.5px] text-[rgb(var(--aegis-text-muted))] leading-relaxed max-w-[200px]">
                            Local AI agent observability. Zero cloud. Full control.
                        </p>

                        {/* Privacy callout */}
                        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[rgb(var(--aegis-bg-card))] border border-[rgb(var(--aegis-bg-border))] w-fit">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span className="text-[11.5px] text-[rgb(var(--aegis-text-muted))]">
                                Zero telemetry. Your data stays local.
                            </span>
                        </div>

                        {/* Social icons */}
                        <div className="flex items-center gap-3">
                            {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-[rgb(var(--aegis-bg-card))] border border-[rgb(var(--aegis-bg-border))] text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))] hover:border-violet-500/40 transition-all duration-150"
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Three link columns */}
                    {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                        <div key={category} className="flex flex-col gap-5">
                            <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[rgb(var(--aegis-text-muted))]">
                                {category}
                            </p>
                            <ul className="flex flex-col gap-4">
                                {links.map(link => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            target={"external" in link && link.external ? "_blank" : undefined}
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-[13.5px] text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))] transition-colors duration-150 w-fit group"
                                        >
                                            {link.label}
                                            {"external" in link && link.external && (
                                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity -translate-y-px" />
                                            )}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* ── Newsletter strip (its own clearly separated row) ── */}
                <div className="py-12 border-t border-[rgb(var(--aegis-bg-border))]">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                            <p className="text-[14px] font-medium text-[rgb(var(--aegis-text-primary))] mb-1">
                                Stay in the loop
                            </p>
                            <p className="text-[13px] text-[rgb(var(--aegis-text-muted))]">
                                Get notified when we ship new features or release updates.
                            </p>
                        </div>
                        {submitted ? (
                            <div className="flex items-center gap-2 text-emerald-400 text-[13.5px] font-medium">
                                <div className="w-4 h-4 rounded-full bg-emerald-400/20 flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                </div>
                                You are on the list — thanks!
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full sm:w-auto">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    required
                                    className="flex-1 sm:w-64 h-9 px-3.5 rounded-lg text-[13.5px] text-[rgb(var(--aegis-text-primary))] placeholder:text-[rgb(var(--aegis-text-muted))] bg-[rgb(var(--aegis-bg-card))] border border-[rgb(var(--aegis-bg-border))] focus:outline-none focus:border-violet-500/60 transition-colors"
                                />
                                <button
                                    type="submit"
                                    className="h-9 px-4 rounded-lg text-[13px] font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-colors flex items-center gap-1.5 shrink-0"
                                >
                                    <Send className="w-3.5 h-3.5" />
                                    Subscribe
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* ── Bottom bar ── */}
                <div className="py-8 border-t border-[rgb(var(--aegis-bg-border))] flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-[12px] text-[rgb(var(--aegis-text-muted))]">
                        © 2026 AegisTrace. All rights reserved. Built for AI engineers.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="/privacy" className="text-[12px] text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))] transition-colors">
                            Privacy
                        </Link>
                        <Link href="/terms" className="text-[12px] text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))] transition-colors">
                            Terms
                        </Link>
                        <a
                            href="https://github.com/sad-bilota/aegistrace"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-[12px] text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))] transition-colors"
                        >
                            <Github className="w-3 h-3" />
                            Open Source
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    )
}
