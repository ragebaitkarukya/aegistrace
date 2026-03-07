"use client";
import React, { useEffect, useState } from "react"

export function AegisTextStyles() {
    const pageStyles = `
    #mouse-gradient-aegis {
      position: fixed;
      pointer-events: none;
      border-radius: 9999px;
      background-image: radial-gradient(circle, rgba(156, 163, 175, 0.05), rgba(107, 114, 128, 0.05), transparent 70%);
      transform: translate(-50%, -50%);
      will-change: left, top, opacity;
      transition: left 70ms linear, top 70ms linear, opacity 300ms ease-out;
      z-index: 9998;
    }
    @keyframes word-appear {
      0%   { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); }
      50%  { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); }
      100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }
    @keyframes grid-draw {
      0%   { stroke-dashoffset: 1000; opacity: 0; }
      50%  { opacity: 0.3; }
      100% { stroke-dashoffset: 0; opacity: 0.15; }
    }
    @keyframes pulse-glow {
      0%, 100% { opacity: 0.1; transform: scale(1); }
      50%       { opacity: 0.3; transform: scale(1.1); }
    }
    @keyframes underline-grow {
      to { width: 100%; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
      25%  { transform: translateY(-10px) translateX(5px); opacity: 0.6; }
      50%  { transform: translateY(-5px) translateX(-3px); opacity: 0.4; }
      75%  { transform: translateY(-15px) translateX(7px); opacity: 0.8; }
    }
    .word-animate {
      display: inline-block;
      opacity: 0;
      margin: 0 0.1em;
      transition: color 0.3s ease, transform 0.3s ease;
    }
    .word-animate:hover {
      color: #cbd5e1;
      transform: translateY(-2px);
    }
    .word-animate-visible {
      animation: word-appear 0.8s ease-out forwards;
    }
    .grid-line {
      stroke: #94a3b8;
      stroke-width: 0.5;
      opacity: 0;
      stroke-dasharray: 5 5;
      stroke-dashoffset: 1000;
      animation: grid-draw 2s ease-out forwards;
    }
    .detail-dot {
      fill: #cbd5e1;
      opacity: 0;
      animation: pulse-glow 3s ease-in-out infinite;
    }
    .text-decoration-aegis {
      position: relative;
    }
    .text-decoration-aegis::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, #cbd5e1, transparent);
      animation: underline-grow 2s ease-out forwards;
      animation-delay: 2s;
    }
    .floating-dot {
      position: absolute;
      width: 2px;
      height: 2px;
      background: #cbd5e1;
      border-radius: 50%;
      opacity: 0;
      animation: float 4s ease-in-out infinite;
      animation-play-state: paused;
    }
    .ripple-effect {
      position: fixed;
      width: 4px;
      height: 4px;
      background: rgba(203, 213, 225, 0.6);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      animation: pulse-glow 1s ease-out forwards;
      z-index: 9999;
    }
    .aegis-mono-label {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-weight: 300;
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #cbd5e1;
      opacity: 0.8;
    }
    .aegis-heading-primary {
      font-weight: 200;
      line-height: 1.2;
      letter-spacing: -0.025em;
      color: #f8fafc;
    }
    .aegis-heading-secondary {
      font-weight: 100;
      line-height: 1.6;
      letter-spacing: 0.05em;
      color: #cbd5e1;
    }
    .aegis-divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, #cbd5e1, transparent);
      opacity: 0.3;
    }
  `

    return <style>{pageStyles}</style>
}

export function MouseGradient() {
    const [pos, setPos] = useState({ left: "0px", top: "0px", opacity: 0 })

    useEffect(() => {
        const onMove = (e: MouseEvent) =>
            setPos({ left: `${e.clientX}px`, top: `${e.clientY}px`, opacity: 1 })
        const onLeave = () =>
            setPos(p => ({ ...p, opacity: 0 }))
        document.addEventListener("mousemove", onMove)
        document.addEventListener("mouseleave", onLeave)
        return () => {
            document.removeEventListener("mousemove", onMove)
            document.removeEventListener("mouseleave", onLeave)
        }
    }, [])

    return (
        <div
            id="mouse-gradient-aegis"
            className="w-60 h-60 blur-xl sm:w-80 sm:h-80 sm:blur-2xl md:w-96 md:h-96 md:blur-3xl"
            style={{ left: pos.left, top: pos.top, opacity: pos.opacity }}
        />
    )
}

export function ClickRipples() {
    const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([])

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const r = { id: Date.now(), x: e.clientX, y: e.clientY }
            setRipples(p => [...p, r])
            setTimeout(() => setRipples(p => p.filter(x => x.id !== r.id)), 1000)
        }
        document.addEventListener("click", onClick)
        return () => document.removeEventListener("click", onClick)
    }, [])

    return (
        <>
            {ripples.map(r => (
                <div
                    key={r.id}
                    className="ripple-effect"
                    style={{ left: r.x, top: r.y }}
                />
            ))}
        </>
    )
}

export function WordAnimator() {
    useEffect(() => {
        const trigger = () => {
            document.querySelectorAll(".word-animate").forEach(el => {
                const delay = parseInt(el.getAttribute("data-delay") || "0")
                setTimeout(() => {
                    if (el instanceof HTMLElement)
                        el.classList.add("word-animate-visible")
                }, delay)
            })
        }
        const t = setTimeout(trigger, 500)
        return () => clearTimeout(t)
    }, [])

    useEffect(() => {
        const els = document.querySelectorAll(".word-animate")
        const onIn = (e: Event) => { if (e.target instanceof HTMLElement) e.target.style.textShadow = "0 0 20px rgba(203,213,225,0.5)" }
        const onOut = (e: Event) => { if (e.target instanceof HTMLElement) e.target.style.textShadow = "none" }
        els.forEach(el => { el.addEventListener("mouseenter", onIn); el.addEventListener("mouseleave", onOut) })
        return () => els.forEach(el => { el.removeEventListener("mouseenter", onIn); el.removeEventListener("mouseleave", onOut) })
    }, [])

    return null
}

export function BackgroundGrid() {
    return (
        <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <pattern id="aegis-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100,116,139,0.1)" strokeWidth="0.5" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#aegis-grid)" />
            <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line" style={{ animationDelay: "0.5s" }} />
            <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line" style={{ animationDelay: "1s" }} />
            <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line" style={{ animationDelay: "1.5s" }} />
            <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line" style={{ animationDelay: "2s" }} />
            <circle cx="20%" cy="20%" r="2" className="detail-dot" style={{ animationDelay: "3s" }} />
            <circle cx="80%" cy="20%" r="2" className="detail-dot" style={{ animationDelay: "3.2s" }} />
            <circle cx="20%" cy="80%" r="2" className="detail-dot" style={{ animationDelay: "3.4s" }} />
            <circle cx="80%" cy="80%" r="2" className="detail-dot" style={{ animationDelay: "3.6s" }} />
            <circle cx="50%" cy="50%" r="1.5" className="detail-dot" style={{ animationDelay: "4s" }} />
        </svg>
    )
}
