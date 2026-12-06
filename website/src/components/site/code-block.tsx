"use client"

import { useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { highlight } from "@/components/landing/code-showcase"

/** A code sample with a working copy button. */
export function CodeBlock({ code, lang = "sh", file }: { code: string; lang?: "py" | "sh"; file?: string }) {
    const [copied, setCopied] = useState(false)
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

    async function copy() {
        try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => setCopied(false), 1600)
        } catch {
            /* clipboard blocked: the code is still selectable */
        }
    }

    return (
        <div className="my-6 overflow-hidden rounded-[8px] border border-[var(--line)] bg-[var(--paper)]">
            <div className="flex h-10 items-center justify-between border-b border-[var(--line)] pl-4 pr-2">
                <span className="font-mono text-[11px] text-[var(--muted)]">{file ?? (lang === "py" ? "python" : "terminal")}</span>
                <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? "Copied" : "Copy code"}
                    className="press inline-flex h-7 items-center gap-1.5 rounded-[5px] px-2 text-[12px] text-[var(--muted)] hover:text-[var(--ink)]"
                >
                    {copied ? <Check className="size-3.5" strokeWidth={1.5} /> : <Copy className="size-3.5" strokeWidth={1.5} />}
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
            <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.7]">
                <code>
                    {code.split("\n").map((line, i) => (
                        <span key={i} className="block whitespace-pre">
                            {line ? highlight(line, lang) : " "}
                        </span>
                    ))}
                </code>
            </pre>
        </div>
    )
}
