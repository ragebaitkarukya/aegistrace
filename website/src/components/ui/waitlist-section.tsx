"use client";

import React, { useState } from "react";
import { Input } from "./input";
import { Button } from "./button";

export function WaitlistSection() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus("loading");

        // Simulate API call
        setTimeout(() => {
            setStatus("success");
            setEmail("");
        }, 1500);
    };

    return (
        <section id="waitlist" className="py-24 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-indigo-500/5 blur-[120px] rounded-full -translate-y-1/2" />

            <div className="relative z-10 max-w-4xl mx-auto bg-[#0d111d]/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                    Join the waitlist
                </div>

                <h2 className="text-3xl md:text-5xl font-black text-slate-50 mb-6 tracking-tight">
                    Secure your spot for the <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">local-first</span> revolution.
                </h2>

                <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                    We're rolling out AegisTrace to select development teams. Join the waitlist to get early access to the Engine and Dashboard.
                </p>

                {status === "success" ? (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-emerald-400 font-medium animate-in fade-in zoom-in duration-300">
                        <span className="text-2xl block mb-2">🎉</span>
                        You're on the list! We'll reach out as soon as a spot opens up.
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <Input
                            type="email"
                            placeholder="engineering@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="bg-slate-900/50 border-slate-700 h-12 text-slate-100 placeholder:text-slate-500 focus:ring-indigo-500/50"
                        />
                        <Button
                            type="submit"
                            disabled={status === "loading"}
                            className="h-12 px-8 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-bold transition-all duration-200 shadow-lg shadow-indigo-500/20"
                        >
                            {status === "loading" ? "Joining..." : "Get Early Access"}
                        </Button>
                    </form>
                )}

                <p className="mt-6 text-slate-500 text-xs">
                    No spam. Just hard-hitting updates on local AI forensics.
                </p>
            </div>
        </section>
    );
}
