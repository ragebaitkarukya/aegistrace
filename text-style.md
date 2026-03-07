# AegisTrace Website — Text Style Guide
**File:** text-style.md  
**Purpose:** Paste this prompt into any AI (Claude, Cursor, Copilot) to apply the DigitalSerenity animated text style across the AegisTrace marketing website.  
**What it does:** Replaces static text rendering with animated, scroll-triggered, hover-reactive text that feels premium and technical.

---

## What This Text Style Is

The DigitalSerenity style is a **dark, minimal, high-end animated text system** built for landing pages. It gives the website:

- **Word-by-word animated entrances** — each word flies in with a blur-to-clear effect on a staggered delay
- **Mouse-reactive gradient** — a soft glowing circle follows the cursor across the entire page
- **Click ripple effects** — small particles burst at every click point
- **Hover glow on text** — words glow subtly when the mouse passes over them
- **Animated SVG grid lines** — architectural grid lines draw themselves across the background
- **Floating particles** — tiny dots drift in ambient motion triggered by scroll
- **Underline grow animations** — decorative underlines slide outward under key headlines
- **Corner bracket decorations** — subtle bracket marks appear in all four corners of sections

This style is **already built for dark backgrounds** — perfect for AegisTrace's dark, technical, privacy-focused brand.

---

## Before You Start

Make sure your website already has:
```bash
# These should already be installed from previous setup
npm install framer-motion tailwindcss
```

No additional packages are needed. This component uses pure React hooks and CSS animations.

---

## STEP 1 — Add The Component File

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website with TypeScript and Tailwind CSS for a product 
called AegisTrace — a local AI agent observability tool. The site uses a dark theme.

STEP 1: Create the file /components/ui/digital-serenity-animated-landing-page.tsx 
with this exact code. Do not modify any of the logic, animations, or styles:

import React, { useState, useEffect, useRef } from 'react';

const DigitalSerenity = () => {
  const [mouseGradientStyle, setMouseGradientStyle] = useState({
    left: '0px',
    top: '0px',
    opacity: 0,
  });
  const [ripples, setRipples] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const wordsRef = useRef([]);
  const floatingElementsRef = useRef([]);

  useEffect(() => {
    const animateWords = () => {
      const wordElements = document.querySelectorAll('.word-animate');
      wordElements.forEach(word => {
        const delay = parseInt(word.getAttribute('data-delay')) || 0;
        setTimeout(() => {
          if (word) word.style.animation = 'word-appear 0.8s ease-out forwards';
        }, delay);
      });
    };
    const timeoutId = setTimeout(animateWords, 500);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouseGradientStyle({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`,
        opacity: 1,
      });
    };
    const handleMouseLeave = () => {
      setMouseGradientStyle(prev => ({ ...prev, opacity: 0 }));
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples(prev => [...prev, newRipple]);
      setTimeout(() => setRipples(prev => prev.filter(r => r.id !== newRipple.id)), 1000);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);
  
  useEffect(() => {
    const wordElements = document.querySelectorAll('.word-animate');
    const handleMouseEnter = (e) => { if (e.target) e.target.style.textShadow = '0 0 20px rgba(203, 213, 225, 0.5)'; };
    const handleMouseLeave = (e) => { if (e.target) e.target.style.textShadow = 'none'; };
    wordElements.forEach(word => {
      word.addEventListener('mouseenter', handleMouseEnter);
      word.addEventListener('mouseleave', handleMouseLeave);
    });
    return () => {
      wordElements.forEach(word => {
        if (word) {
          word.removeEventListener('mouseenter', handleMouseEnter);
          word.removeEventListener('mouseleave', handleMouseLeave);
        }
      });
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.floating-element-animate');
    floatingElementsRef.current = Array.from(elements);
    const handleScroll = () => {
      if (!scrolled) {
        setScrolled(true);
        floatingElementsRef.current.forEach((el, index) => {
          setTimeout(() => {
            if (el) {
              el.style.animationPlayState = 'running';
              el.style.opacity = '';
            }
          }, (parseFloat(el.style.animationDelay || "0") * 1000) + index * 100);
        });
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const pageStyles = `
    #mouse-gradient-react {
      position: fixed;
      pointer-events: none;
      border-radius: 9999px;
      background-image: radial-gradient(circle, rgba(156, 163, 175, 0.05), rgba(107, 114, 128, 0.05), transparent 70%);
      transform: translate(-50%, -50%);
      will-change: left, top, opacity;
      transition: left 70ms linear, top 70ms linear, opacity 300ms ease-out;
    }
    @keyframes word-appear { 0% { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); } 50% { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
    @keyframes grid-draw { 0% { stroke-dashoffset: 1000; opacity: 0; } 50% { opacity: 0.3; } 100% { stroke-dashoffset: 0; opacity: 0.15; } }
    @keyframes pulse-glow { 0%, 100% { opacity: 0.1; transform: scale(1); } 50% { opacity: 0.3; transform: scale(1.1); } }
    .word-animate { display: inline-block; opacity: 0; margin: 0 0.1em; transition: color 0.3s ease, transform 0.3s ease; }
    .word-animate:hover { color: #cbd5e1; transform: translateY(-2px); }
    .grid-line { stroke: #94a3b8; stroke-width: 0.5; opacity: 0; stroke-dasharray: 5 5; stroke-dashoffset: 1000; animation: grid-draw 2s ease-out forwards; }
    .detail-dot { fill: #cbd5e1; opacity: 0; animation: pulse-glow 3s ease-in-out infinite; }
    .corner-element-animate { position: absolute; width: 40px; height: 40px; border: 1px solid rgba(203, 213, 225, 0.2); opacity: 0; animation: word-appear 1s ease-out forwards; }
    .text-decoration-animate { position: relative; }
    .text-decoration-animate::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1px; background: linear-gradient(90deg, transparent, #cbd5e1, transparent); animation: underline-grow 2s ease-out forwards; animation-delay: 2s; }
    @keyframes underline-grow { to { width: 100%; } }
    .floating-element-animate { position: absolute; width: 2px; height: 2px; background: #cbd5e1; border-radius: 50%; opacity: 0; animation: float 4s ease-in-out infinite; animation-play-state: paused; }
    @keyframes float { 0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; } 25% { transform: translateY(-10px) translateX(5px); opacity: 0.6; } 50% { transform: translateY(-5px) translateX(-3px); opacity: 0.4; } 75% { transform: translateY(-15px) translateX(7px); opacity: 0.8; } }
    .ripple-effect { position: fixed; width: 4px; height: 4px; background: rgba(203, 213, 225, 0.6); border-radius: 50%; transform: translate(-50%, -50%); pointer-events: none; animation: pulse-glow 1s ease-out forwards; z-index: 9999; }
  `;

  return (
    <>
      <style>{pageStyles}</style>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 overflow-hidden relative">
        
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <pattern id="gridReactDarkResponsive" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100, 116, 139, 0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gridReactDarkResponsive)" />
          <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line" style={{ animationDelay: '0.5s' }} />
          <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line" style={{ animationDelay: '1s' }} />
          <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line" style={{ animationDelay: '1.5s' }} />
          <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line" style={{ animationDelay: '2s' }} />
          <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line" style={{ animationDelay: '2.5s', opacity: '0.05' }} />
          <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line" style={{ animationDelay: '3s', opacity: '0.05' }} />
          <circle cx="20%" cy="20%" r="2" className="detail-dot" style={{ animationDelay: '3s' }} />
          <circle cx="80%" cy="20%" r="2" className="detail-dot" style={{ animationDelay: '3.2s' }} />
          <circle cx="20%" cy="80%" r="2" className="detail-dot" style={{ animationDelay: '3.4s' }} />
          <circle cx="80%" cy="80%" r="2" className="detail-dot" style={{ animationDelay: '3.6s' }} />
          <circle cx="50%" cy="50%" r="1.5" className="detail-dot" style={{ animationDelay: '4s' }} />
        </svg>

        <div className="corner-element-animate top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8" style={{ animationDelay: '4s' }}>
          <div className="absolute top-0 left-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full"></div>
        </div>
        <div className="corner-element-animate top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8" style={{ animationDelay: '4.2s' }}>
          <div className="absolute top-0 right-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full"></div>
        </div>
        <div className="corner-element-animate bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8" style={{ animationDelay: '4.4s' }}>
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full"></div>
        </div>
        <div className="corner-element-animate bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8" style={{ animationDelay: '4.6s' }}>
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full"></div>
        </div>

        <div className="floating-element-animate" style={{ top: '25%', left: '15%', animationDelay: '0.5s' }}></div>
        <div className="floating-element-animate" style={{ top: '60%', left: '85%', animationDelay: '1s' }}></div>
        <div className="floating-element-animate" style={{ top: '40%', left: '10%', animationDelay: '1.5s' }}></div>
        <div className="floating-element-animate" style={{ top: '75%', left: '90%', animationDelay: '2s' }}></div>

        <div className="relative z-10 min-h-screen flex flex-col justify-between items-center px-6 py-10 sm:px-8 sm:py-12 md:px-16 md:py-20">
          <div className="text-center">
            <h2 className="text-xs sm:text-sm font-mono font-light text-slate-300 uppercase tracking-[0.2em] opacity-80">
              <span className="word-animate" data-delay="0">Stillness</span>
              <span className="word-animate" data-delay="300">speaks.</span>
            </h2>
            <div className="mt-4 w-12 sm:w-16 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-30 mx-auto"></div>
          </div>

          <div className="text-center max-w-5xl mx-auto relative">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight leading-tight tracking-tight text-slate-50 text-decoration-animate">
              <div className="mb-4 md:mb-6">
                <span className="word-animate" data-delay="700">Find</span>
                <span className="word-animate" data-delay="850">your</span>
                <span className="word-animate" data-delay="1000">center,</span>
              </div>
              <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-thin text-slate-300 leading-relaxed tracking-wide">
                <span className="word-animate" data-delay="1400">where</span>
                <span className="word-animate" data-delay="1550">peace</span>
                <span className="word-animate" data-delay="1700">resides</span>
                <span className="word-animate" data-delay="1850">and</span>
                <span className="word-animate" data-delay="2000">clarity</span>
                <span className="word-animate" data-delay="2150">awakens</span>
                <span className="word-animate" data-delay="2300">within</span>
                <span className="word-animate" data-delay="2450">the</span>
                <span className="word-animate" data-delay="2600">soul.</span>
              </div>
            </h1>
            <div className="absolute -left-6 sm:-left-8 top-1/2 transform -translate-y-1/2 w-3 sm:w-4 h-px bg-slate-300 opacity-0" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '3.2s' }}></div>
            <div className="absolute -right-6 sm:-right-8 top-1/2 transform -translate-y-1/2 w-3 sm:w-4 h-px bg-slate-300 opacity-0" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '3.4s' }}></div>
          </div>

          <div className="text-center">
            <div className="mb-4 w-12 sm:w-16 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-30 mx-auto"></div>
            <h2 className="text-xs sm:text-sm font-mono font-light text-slate-300 uppercase tracking-[0.2em] opacity-80">
              <span className="word-animate" data-delay="3000">Observe,</span>
              <span className="word-animate" data-delay="3200">accept,</span>
              <span className="word-animate" data-delay="3400">let</span>
              <span className="word-animate" data-delay="3550">go.</span>
            </h2>
            <div className="mt-6 flex justify-center space-x-4 opacity-0" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '4.2s' }}>
              <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40"></div>
              <div className="w-1 h-1 bg-slate-300 rounded-full opacity-60"></div>
              <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>

        <div 
          id="mouse-gradient-react"
          className="w-60 h-60 blur-xl sm:w-80 sm:h-80 sm:blur-2xl md:w-96 md:h-96 md:blur-3xl"
          style={{
            left: mouseGradientStyle.left,
            top: mouseGradientStyle.top,
            opacity: mouseGradientStyle.opacity,
          }}
        ></div>

        {ripples.map(ripple => (
          <div
            key={ripple.id}
            className="ripple-effect"
            style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
          ></div>
        ))}
      </div>
    </>
  );
};

export default DigitalSerenity;
```

---

## STEP 2 — Apply Text Styles To The AegisTrace Homepage

### Prompt — Paste This Into Your AI

```
I have a component at /components/ui/digital-serenity-animated-landing-page.tsx
that exports a default component called DigitalSerenity.

I want to extract its TEXT STYLE SYSTEM and apply it to the AegisTrace marketing 
website homepage at website/app/page.tsx.

Do NOT use the DigitalSerenity component itself as a full page.
Instead, extract and apply its animation classes, CSS keyframes, mouse effects,
and text rendering patterns to the existing homepage content.

Here is exactly what to do:

─────────────────────────────────────────────
PART A — Add Global Animation Styles
─────────────────────────────────────────────

Create a new file website/components/ui/text-styles.tsx with this content:

"use client"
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
    const onIn  = (e: Event) => { if (e.target instanceof HTMLElement) e.target.style.textShadow = "0 0 20px rgba(203,213,225,0.5)" }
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


─────────────────────────────────────────────
PART B — Apply To layout.tsx (Global Effects)
─────────────────────────────────────────────

Open website/app/layout.tsx and do the following:
- Add these imports at the top:
  import { AegisTextStyles, MouseGradient, ClickRipples, WordAnimator } from "@/components/ui/text-styles"
- Inside the <body> tag, add these 4 components right after the opening <body>:
  <AegisTextStyles />
  <WordAnimator />
  <MouseGradient />
  <ClickRipples />
- This wires the mouse gradient, click ripples, and word animation trigger
  globally across every page of the website


─────────────────────────────────────────────
PART C — Apply Text Style Classes To homepage
─────────────────────────────────────────────

Open website/app/page.tsx and apply these text style changes:

1. HERO SECTION — Main headline:
   - Find the main <h1> tag in the hero
   - Add class: "aegis-heading-primary text-decoration-aegis"
   - Wrap each word in: <span className="word-animate" data-delay="700">Word</span>
   - Use increasing data-delay values (700, 850, 1000, 1150...) per word
   - Example for "Know What Your Agent Did":
     <h1 className="text-5xl sm:text-7xl md:text-8xl font-extralight leading-tight 
       tracking-tight text-slate-50 text-decoration-aegis aegis-heading-primary">
       <span className="word-animate" data-delay="700">Know</span>
       <span className="word-animate" data-delay="850">What</span>
       <span className="word-animate" data-delay="1000">Your</span>
       <span className="word-animate" data-delay="1150">Agent</span>
       <span className="word-animate" data-delay="1300">Did.</span>
     </h1>

2. HERO SECTION — Subheadline:
   - Find the subheadline <p> tag
   - Add class: "aegis-heading-secondary"
   - Wrap each phrase in word-animate spans with higher delays (1600+)
   - Example:
     <p className="text-xl sm:text-2xl font-thin aegis-heading-secondary">
       <span className="word-animate" data-delay="1600">Local.</span>
       <span className="word-animate" data-delay="1750">Private.</span>
       <span className="word-animate" data-delay="1900">Complete.</span>
     </p>

3. SECTION LABELS — Small uppercase labels above section headings:
   - Any small label text like "FEATURES", "HOW IT WORKS", "PRICING"
   - Add class: "aegis-mono-label"
   - Wrap words in: <span className="word-animate" data-delay="X">LABEL</span>
   - Example:
     <p className="aegis-mono-label">
       <span className="word-animate" data-delay="0">Zero</span>
       <span className="word-animate" data-delay="200">cloud.</span>
       <span className="word-animate" data-delay="400">Zero</span>
       <span className="word-animate" data-delay="600">telemetry.</span>
     </p>

4. SECTION DIVIDERS — Replace plain <hr> or border dividers with:
   <div className="aegis-divider my-8 w-16 mx-auto" />
   or for full-width:
   <div className="aegis-divider my-12 w-full" />

5. BACKGROUND GRID — Add the animated SVG grid to the hero section:
   - Import BackgroundGrid: 
     import { BackgroundGrid } from "@/components/ui/text-styles"
   - Make the hero section div position: relative and overflow: hidden
   - Add <BackgroundGrid /> as the first child inside the hero section div:
     <section className="relative overflow-hidden min-h-screen ...">
       <BackgroundGrid />
       {/* rest of hero content */}
     </section>

6. FLOATING DOTS — Add these 4 ambient floating dots inside the hero section
   (after BackgroundGrid, before the text content):
   <div className="floating-dot" style={{ top: '25%', left: '15%', animationDelay: '0.5s' }} />
   <div className="floating-dot" style={{ top: '60%', left: '85%', animationDelay: '1s' }} />
   <div className="floating-dot" style={{ top: '40%', left: '10%', animationDelay: '1.5s' }} />
   <div className="floating-dot" style={{ top: '75%', left: '90%', animationDelay: '2s' }} />

7. THREE DOTS DECORATION — Add this decorative element at the end of the hero section,
   above the scroll indicator:
   <div className="flex justify-center space-x-4 opacity-0 mt-8"
        style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '4.2s' }}>
     <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40" />
     <div className="w-1 h-1 bg-slate-300 rounded-full opacity-60" />
     <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40" />
   </div>


─────────────────────────────────────────────
PART D — Apply Text Styles To Other Pages
─────────────────────────────────────────────

Apply the same word-animate pattern to these pages:

/app/pricing/page.tsx:
- Wrap the page title words in word-animate spans
- Add aegis-mono-label to the "CHOOSE YOUR PLAN" label
- Add a BackgroundGrid behind the pricing section

/app/docs/page.tsx (if it exists):
- Wrap the docs hero headline in word-animate spans with delays starting at 700
- Add aegis-mono-label to section labels like "QUICK START", "INSTALLATION"

/app/waitlist/page.tsx (if it exists):
- Wrap "Join the Waitlist" headline in word-animate spans
- Add aegis-heading-secondary class to subtext


─────────────────────────────────────────────
PART E — Verify Everything Works
─────────────────────────────────────────────

Run the dev server and confirm:
- Homepage headline animates word by word on load (blur → clear)
- Hovering over headline words makes them glow and lift slightly
- Moving the mouse creates a soft radial gradient that follows the cursor
- Clicking anywhere creates a tiny white particle burst
- Animated grid lines draw themselves in the hero background
- Pulsing dots appear at grid intersections
- Decorative floating dots drift in the hero section
- All pages share these global effects (mouse gradient + ripples)
- No TypeScript errors in terminal
- No console errors in browser
```

---

## Text Style Classes — Reference Card

Use these classes anywhere in the website for consistent styling:

| Class | What It Does | Use For |
|---|---|---|
| `word-animate` | Hides word, animates in when triggered | Any word you want to animate in |
| `data-delay="700"` | Stagger delay in milliseconds | Controls when each word appears |
| `aegis-heading-primary` | Extralight, tight tracking, slate-50 | Main hero headlines |
| `aegis-heading-secondary` | Thin weight, wide tracking, slate-300 | Sub-headlines, descriptions |
| `aegis-mono-label` | Monospace, uppercase, wide tracking | Section labels above headings |
| `text-decoration-aegis` | Adds animated underline that grows | Key section headings |
| `aegis-divider` | Gradient line fading at edges | Between sections |
| `floating-dot` | Tiny ambient dot that drifts | Background decoration |
| `grid-line` | SVG line that draws itself | Background SVG elements |
| `detail-dot` | Pulsing SVG circle | Grid intersection dots |

---

## Word Animation — Delay Guide

Use these delay values to stagger words naturally:

```
First word:    data-delay="700"
Second word:   data-delay="850"
Third word:    data-delay="1000"
Fourth word:   data-delay="1150"
Fifth word:    data-delay="1300"

Next line starts at: data-delay="1600"
Each word after:     +150ms per word

Subheadline starts:  data-delay="2000"
Section labels:      data-delay="0" (they appear immediately on scroll)
```

---

## Files Modified / Created

```
website/
├── components/
│   └── ui/
│       ├── text-styles.tsx                              ← CREATED (all style utilities)
│       └── digital-serenity-animated-landing-page.tsx  ← CREATED (original component)
├── app/
│   ├── layout.tsx          ← MODIFIED (global effects added to body)
│   ├── page.tsx            ← MODIFIED (hero text wrapped, grid added)
│   ├── pricing/page.tsx    ← MODIFIED (title animated)
│   ├── docs/page.tsx       ← MODIFIED (headline animated)
│   └── waitlist/page.tsx   ← MODIFIED (headline animated)
```

---

## Verify Checklist

```
✅ Homepage headline appears word by word with blur effect on load
✅ Each word glows and lifts on hover
✅ Mouse cursor leaves a soft glowing trail across the page
✅ Clicking anywhere creates a small white particle burst
✅ SVG grid lines draw themselves in the hero background
✅ Small pulsing dots appear at grid intersections
✅ Floating ambient dots drift slowly in the hero section
✅ Decorative underline grows under the main headline
✅ Three-dot decoration animates in below the hero text
✅ Mouse gradient and ripples work on ALL pages (not just homepage)
✅ Section labels use monospace uppercase style
✅ Dividers use gradient fade style
✅ Pricing page title animates in with word-animate
✅ No TypeScript errors
✅ No console errors
```

---

You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
typewriter-text.tsx
"use client";

import * as React from "react"
import { useEffect, useState } from "react";
 
export interface TypewriterProps {
  text: string | string[];
  speed?: number;
  cursor?: string;
  loop?: boolean;
  deleteSpeed?: number;
  delay?: number;
  className?: string;
}
 
export function Typewriter({
  text,
  speed = 100,
  cursor = "|",
  loop = false,
  deleteSpeed = 50,
  delay = 1500,
  className,
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textArrayIndex, setTextArrayIndex] = useState(0);
 
  // Validate and process input text
  const textArray = Array.isArray(text) ? text : [text];
  const currentText = textArray[textArrayIndex] || "";
 
  useEffect(() => {
    if (!currentText) return;
 
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentIndex < currentText.length) {
            setDisplayText((prev) => prev + currentText[currentIndex]);
            setCurrentIndex((prev) => prev + 1);
          } else if (loop) {
            setTimeout(() => setIsDeleting(true), delay);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText((prev) => prev.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentIndex(0);
            setTextArrayIndex((prev) => (prev + 1) % textArray.length);
          }
        }
      },
      isDeleting ? deleteSpeed : speed,
    );
 
    return () => clearTimeout(timeout);
  }, [
    currentIndex,
    isDeleting,
    currentText,
    loop,
    speed,
    deleteSpeed,
    delay,
    displayText,
    text,
  ]);
 
  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">{cursor}</span>
    </span>
  );
}

demo.tsx
import { Typewriter } from "@/components/ui/typewriter-text"

const DemoVariant1 = () => {
    return (
        <>
            <Typewriter
                text={["Welcome to HextaUI", "Build awesome websites.", "hextaui.com"]}
                speed={100}
                loop={true}
                className="text-xl font-medium"
            />
        </>
    )
}

export { DemoVariant1 }
```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them




---


You are given a task to integrate an existing React component in the codebase

The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
text-reveal.tsx
"use client";

import { FC, ReactNode, useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";

interface TextRevealByWordProps {
  text: string;
  className?: string;
}

const TextRevealByWord: FC<TextRevealByWordProps> = ({
  text,
  className,
}) => {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });
  const words = text.split(" ");

  return (
    <div ref={targetRef} className={cn("relative z-0 h-[200vh]", className)}>
      <div
        className={
          "sticky top-0 mx-auto flex h-[50%] max-w-4xl items-center bg-transparent px-[1rem] py-[5rem]"
        }
      >
        <p
          ref={targetRef}
          className={
            "flex flex-wrap p-5 text-2xl font-bold text-black/20 dark:text-white/20 md:p-8 md:text-3xl lg:p-10 lg:text-4xl xl:text-5xl"
          }
        >
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
};

interface WordProps {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}

const Word: FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="xl:lg-3 relative mx-1 lg:mx-2.5">
      <span className={"absolute opacity-30"}>{children}</span>
      <motion.span
        style={{ opacity: opacity }}
        className={"text-black dark:text-white"}
      >
        {children}
      </motion.span>
    </span>
  );
};

export { TextRevealByWord };


demo.tsx
"use client";
import { TextRevealByWord } from "@/components/ui/text-reveal";
import { cn } from "@/lib/utils";

export function TextRevealDemo() {
  return (
    <div className="min-h-[200vh] w-full relative">
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-5xl mx-auto p-4">
          <div
            className={cn(
              "rounded-lg w-full h-[500px]",
              "border border-neutral-200 dark:border-neutral-800",
              "bg-white/50 dark:bg-black/50 backdrop-blur-sm",
              "flex items-center justify-center",
              "pointer-events-auto"
            )}
          >
            <TextRevealByWord text="Magic UI will change the way you design." />
          </div>
        </div>
      </div>

      <div className="h-[200vh]" aria-hidden="true" />
    </div>
  );
}
```

Install NPM dependencies:
```bash
framer-motion
```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them
