# AegisTrace Website — UI Components Integration Guide
**File:** ui-components.md  
**Purpose:** Paste these prompts one at a time into any AI (Claude, Cursor, Copilot) to build the complete AegisTrace marketing website.  
**Order:** Step 0 → Nav → Background → Pricing → Cards → Footer  
**Project:** `/website` folder (Next.js 14 + TypeScript + Tailwind)

---

## Before You Start — One-Time Setup

Run this once inside your `/website` folder before touching anything else:

```bash
# Install ALL dependencies needed by every component in this file
npm install framer-motion @radix-ui/react-slot @radix-ui/react-label \
  @radix-ui/react-switch @radix-ui/react-tooltip \
  class-variance-authority lucide-react clsx tailwind-merge

# Initialize shadcn (if not already done)
npx shadcn-ui@latest init
```

When shadcn asks:
- TypeScript: **Yes**
- Style: **Default**
- Base color: **Slate**
- CSS variables: **Yes**
- Components location: **@/components/ui**
- globals.css path: **app/globals.css**

---

## STEP 0 — Site Structure, Pages, Background & Footer Architecture
*Do this FIRST. Every other component depends on this foundation.*

### What This Does
- Creates a **separate dedicated page** for every section (Features, Pricing, Docs, Waitlist, etc.) so each has its own URL — nothing is crammed into one scrolling homepage
- Installs a **shared CSS variable system** so the background colour of every page is pixel-identical in both dark and light mode
- Wires everything into `layout.tsx` as the single source of truth

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 marketing website for AegisTrace — a local AI agent 
observability tool. App Router, TypeScript, Tailwind CSS, shadcn/ui with slate 
base color and darkMode: "class".

Do the following steps exactly:

─────────────────────────────────────────────
PART A — Create All Separate Pages
─────────────────────────────────────────────

IMPORTANT RULE: Every major section of this website must be its own separate 
page with its own URL. Do NOT build everything into a single scrolling homepage.

Create these page files if they do not already exist:

  website/app/page.tsx              → Homepage (hero only, links to other pages)
  website/app/features/page.tsx     → Dedicated Features page
  website/app/pricing/page.tsx      → Dedicated Pricing page
  website/app/docs/page.tsx         → Documentation / Quick Start page
  website/app/waitlist/page.tsx     → Waitlist signup page
  website/app/changelog/page.tsx    → Changelog page
  website/app/privacy/page.tsx      → Privacy policy page
  website/app/terms/page.tsx        → Terms of service page

Each placeholder page should use this exact pattern 
(adjust the page name and title for each):

  export default function FeaturesPage() {
    return (
      <main className="min-h-screen aegis-page-bg">
        <div className="container mx-auto px-6 py-32 text-center">
          <h1 className="text-4xl font-light text-[rgb(var(--aegis-text-primary))]">
            Features
          </h1>
          <p className="mt-4 text-[rgb(var(--aegis-text-muted))]">
            Coming soon.
          </p>
        </div>
      </main>
    )
  }


─────────────────────────────────────────────
PART B — Consistent Background System (globals.css)
─────────────────────────────────────────────

Open website/app/globals.css. ADD the following CSS beneath any existing 
content. Do NOT remove anything already there.

@layer base {
  :root {
    --aegis-bg-primary:    250 250 250;
    --aegis-bg-secondary:  244 244 248;
    --aegis-bg-card:       255 255 255;
    --aegis-bg-border:     226 226 234;
    --aegis-text-primary:  15  15  20;
    --aegis-text-muted:    100 100 115;
    --aegis-accent:        109 40  217;
    --aegis-accent-glow:   139 92  246;
  }

  .dark {
    --aegis-bg-primary:    8   8   15;
    --aegis-bg-secondary:  13  13  22;
    --aegis-bg-card:       18  18  28;
    --aegis-bg-border:     30  30  48;
    --aegis-text-primary:  240 240 250;
    --aegis-text-muted:    140 140 165;
    --aegis-accent:        139 92  246;
    --aegis-accent-glow:   167 139 250;
  }
}

@layer utilities {
  /* Apply to every page's outermost <main> — guarantees consistent background */
  .aegis-page-bg {
    background-color: rgb(var(--aegis-bg-primary));
    color: rgb(var(--aegis-text-primary));
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .aegis-section-alt {
    background-color: rgb(var(--aegis-bg-secondary));
  }

  .aegis-card-bg {
    background-color: rgb(var(--aegis-bg-card));
    border: 1px solid rgb(var(--aegis-bg-border));
    border-radius: 0.75rem;
  }

  /* Hero with a subtle violet glow — same base bg underneath */
  .aegis-hero-bg {
    background:
      radial-gradient(
        ellipse 80% 50% at 50% -20%,
        rgba(139, 92, 246, 0.08) 0%,
        transparent 70%
      ),
      rgb(var(--aegis-bg-primary));
  }

  .aegis-accent-text { color: rgb(var(--aegis-accent)); }
  .aegis-muted-text  { color: rgb(var(--aegis-text-muted)); }
}


─────────────────────────────────────────────
PART C — Wire layout.tsx
─────────────────────────────────────────────

Open website/app/layout.tsx and make these changes:
- In tailwind.config.ts, add darkMode: "class" if not already there
- Set: <html lang="en" className="dark">
- Set: <body className="aegis-page-bg antialiased">
- The Navbar and Footer will be added in later steps


─────────────────────────────────────────────
PART D — Fix Any Existing Pages
─────────────────────────────────────────────

For every existing page file, replace any hardcoded bg classes 
(bg-white, bg-black, bg-slate-900, bg-neutral-950, bg-background)
on the outermost <div> or <main> with the class "aegis-page-bg".

Verify: navigate to /, /features, /pricing, /docs —
all pages should have identical background colour.
```

---

### After Running — Verify
- [ ] All 8 page files exist under `/app/`
- [ ] `globals.css` has all `--aegis-bg-*` CSS variables under `@layer base`
- [ ] `tailwind.config.ts` has `darkMode: "class"`
- [ ] Site starts in dark mode (`<html className="dark">`)
- [ ] Every page has identical dark background

---
---

## COMPONENT 1 — Navigation Menu

### What This Does
Sticky, scroll-aware navigation bar that is fully transparent at the top of the page and gains a frosted-glass background on scroll. Includes the AegisTrace shield logo, desktop nav links with active-page highlighting, Sign In + Get Early Access buttons, and a fully animated hamburger mobile menu that slides in via React Portal. The hamburger icon morphs to an X on toggle.

### Where It Goes
`website/app/layout.tsx` — added once, appears on every single page automatically.

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website for AegisTrace. TypeScript, Tailwind CSS, 
shadcn/ui, App Router. Components in /components/ui. cn() at @/lib/utils.
@radix-ui/react-slot and class-variance-authority are installed.
The aegis CSS variable system from globals.css is in place.

Do the following steps exactly:

─────────────────────────────────────────────
STEP 1: Create /components/ui/use-scroll.tsx
─────────────────────────────────────────────

'use client';
import React from 'react';

export function useScroll(threshold: number) {
  const [scrolled, setScrolled] = React.useState(false);

  const onScroll = React.useCallback(() => {
    setScrolled(window.scrollY > threshold);
  }, [threshold]);

  React.useEffect(() => {
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  React.useEffect(() => {
    onScroll();
  }, [onScroll]);

  return scrolled;
}


─────────────────────────────────────────────
STEP 2: Create /components/ui/menu-toggle-icon.tsx
─────────────────────────────────────────────

'use client';
import React from 'react';
import { cn } from '@/lib/utils';

type MenuToggleProps = React.ComponentProps<'svg'> & {
  open: boolean;
  duration?: number;
};

export function MenuToggleIcon({
  open,
  className,
  fill = 'none',
  stroke = 'currentColor',
  strokeWidth = 2.5,
  strokeLinecap = 'round',
  strokeLinejoin = 'round',
  duration = 500,
  ...props
}: MenuToggleProps) {
  return (
    <svg
      strokeWidth={strokeWidth}
      fill={fill}
      stroke={stroke}
      viewBox="0 0 32 32"
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
      className={cn(
        'transition-transform ease-in-out',
        open && '-rotate-45',
        className,
      )}
      style={{ transitionDuration: `${duration}ms` }}
      {...props}
    >
      <path
        className={cn(
          'transition-all ease-in-out',
          open
            ? '[stroke-dasharray:20_300] [stroke-dashoffset:-32.42px]'
            : '[stroke-dasharray:12_63]',
        )}
        style={{ transitionDuration: `${duration}ms` }}
        d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
      />
      <path d="M7 16 27 16" />
    </svg>
  );
}


─────────────────────────────────────────────
STEP 3: Create /components/ui/navbar.tsx
─────────────────────────────────────────────

'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';
import { createPortal } from 'react-dom';
import { Shield } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Features',  href: '/features'  },
  { label: 'Pricing',   href: '/pricing'   },
  { label: 'Docs',      href: '/docs'      },
  { label: 'Changelog', href: '/changelog' },
];

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(10);
  const pathname = usePathname();

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  React.useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300',
        scrolled && [
          'bg-[rgb(var(--aegis-bg-primary))]/95',
          'supports-[backdrop-filter]:bg-[rgb(var(--aegis-bg-primary))]/50',
          'border-[rgb(var(--aegis-bg-border))]',
          'backdrop-blur-lg',
          'shadow-[0_1px_20px_rgba(0,0,0,0.12)]',
        ]
      )}
    >
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md p-2 hover:bg-[rgb(var(--aegis-bg-card))] transition-colors"
        >
          <div className="w-6 h-6 rounded-md bg-violet-600 flex items-center justify-center shadow-md shadow-violet-600/30">
            <Shield className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-semibold text-[14px] tracking-tight text-[rgb(var(--aegis-text-primary))]">
            Aegis<span className="text-violet-500">Trace</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                buttonVariants({ variant: 'ghost' }),
                'text-[13.5px]',
                pathname === link.href
                  ? 'text-violet-500 bg-violet-500/10'
                  : 'text-[rgb(var(--aegis-text-muted))]'
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="w-px h-5 bg-[rgb(var(--aegis-bg-border))] mx-1" />
          <Button variant="outline" className="text-[13.5px] h-8 px-3">Sign In</Button>
          <Link
            href="/waitlist"
            className="inline-flex items-center justify-center h-8 px-3.5 rounded-md text-[13.5px] font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-md shadow-violet-600/25 transition-all duration-200 hover:-translate-y-px"
          >
            Get Early Access
          </Link>
        </div>

        {/* Mobile hamburger */}
        <Button
          size="icon"
          variant="outline"
          onClick={() => setOpen(!open)}
          className="md:hidden h-8 w-8"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <MenuToggleIcon open={open} className="size-4" duration={300} />
        </Button>
      </nav>

      <MobileMenu open={open} className="flex flex-col justify-between gap-2">
        <div className="grid gap-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                buttonVariants({ variant: 'ghost', className: 'justify-start text-[14px]' }),
                pathname === link.href && 'text-violet-500 bg-violet-500/10'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 pb-4">
          <Button variant="outline" className="w-full bg-transparent">Sign In</Button>
          <Link
            href="/waitlist"
            className="flex items-center justify-center w-full py-2.5 rounded-lg text-[14px] font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-all"
          >
            Get Early Access
          </Link>
        </div>
      </MobileMenu>
    </header>
  );
}

type MobileMenuProps = React.ComponentProps<'div'> & { open: boolean };

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
  if (!open || typeof window === 'undefined') return null;
  return createPortal(
    <div
      id="mobile-menu"
      className={cn(
        'bg-[rgb(var(--aegis-bg-primary))]/95',
        'supports-[backdrop-filter]:bg-[rgb(var(--aegis-bg-primary))]/50',
        'backdrop-blur-lg',
        'fixed top-14 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden',
        'border-y border-[rgb(var(--aegis-bg-border))] md:hidden',
      )}
    >
      <div
        data-slot={open ? 'open' : 'closed'}
        className={cn(
          'data-[slot=open]:animate-in data-[slot=open]:zoom-in-97 ease-out',
          'size-full p-4',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}


─────────────────────────────────────────────
STEP 4: Update layout.tsx
─────────────────────────────────────────────

Open website/app/layout.tsx:
- Add: import { Navbar } from "@/components/ui/navbar"
- Add <Navbar /> as the first child inside <body>
- Sticky positioning is built into the Navbar — no spacer div needed

Final layout.tsx body structure so far:
<body className="aegis-page-bg antialiased">
  <Navbar />
  {children}
</body>


─────────────────────────────────────────────
STEP 5: Verify
─────────────────────────────────────────────

Run dev server and confirm:
- Navbar appears on every page
- Logo: violet shield + "AegisTrace" with violet "Trace"
- At page top: navbar is transparent, no background
- After scrolling 10px: frosted-glass background appears with border
- Active page link highlighted violet
- Desktop: Features / Pricing / Docs / Changelog + Sign In + Get Early Access
- Mobile: hamburger button shown; tapping opens fullscreen portal menu
- Hamburger icon morphs to animated X on open
- Navigating to any page closes the mobile menu automatically
- No TypeScript errors
```

---

### After Running — Verify
- [ ] `/components/ui/use-scroll.tsx` exists
- [ ] `/components/ui/menu-toggle-icon.tsx` exists
- [ ] `/components/ui/navbar.tsx` exists
- [ ] Navbar appears on every page
- [ ] Scroll frosted-glass effect triggers correctly
- [ ] Animated hamburger ↔ X icon works
- [ ] Mobile portal menu opens/closes
- [ ] Active link highlighted violet
- [ ] No TypeScript errors

---
---

## COMPONENT 2 — Animated Background (Hero Section)

### What This Does
Full-screen animated hero with 72 floating SVG path lines that animate continuously, a large letter-by-letter spring-animated title, and a CTA button. Uses `aegis-hero-bg` so it seamlessly matches the background system of every other page.

### Where It Goes
`website/app/page.tsx` — homepage hero section only.

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website for AegisTrace. TypeScript, Tailwind CSS, 
shadcn/ui, App Router. Components in /components/ui. cn() at @/lib/utils.
framer-motion is installed. The aegis-hero-bg CSS class is in globals.css.

STEP 1: Create /components/ui/background-paths.tsx with this exact code:

"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
  }));
  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="w-full h-full text-slate-950 dark:text-white" viewBox="0 0 696 316" fill="none">
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{ pathLength: 1, opacity: [0.3, 0.6, 0.3], pathOffset: [0, 1, 0] }}
            transition={{ duration: 20 + Math.random() * 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
        ))}
      </svg>
    </div>
  );
}

export function BackgroundPaths({ title = "Background Paths" }: { title?: string }) {
  const words = title.split(" ");
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden aegis-hero-bg">
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-8 tracking-tighter">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring", stiffness: 150, damping: 25,
                    }}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-700/80 dark:from-white dark:to-white/80"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <div className="inline-block group relative bg-gradient-to-b from-black/10 to-white/10 dark:from-white/10 dark:to-black/10 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Button
              variant="ghost"
              className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md bg-white/95 hover:bg-white/100 dark:bg-black/95 dark:hover:bg-black/100 text-black dark:text-white transition-all duration-300 group-hover:-translate-y-0.5 border border-black/10 dark:border-white/10"
            >
              <span className="opacity-90 group-hover:opacity-100 transition-opacity">Get Early Access</span>
              <span className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300">→</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


STEP 2: In website/app/page.tsx:
- Add import: import { BackgroundPaths } from "@/components/ui/background-paths"
- Replace the entire hero section with:
  <BackgroundPaths title="Know What Your Agent Did" />
- Keep all other sections unchanged
- Do NOT touch the Navbar (wired in layout.tsx)

STEP 3: Verify
- Hero uses aegis-hero-bg (consistent background with all other pages)
- Title "Know What Your Agent Did" animates letter by letter on load
- CTA button says "Get Early Access"
- No TypeScript errors
```

---

### After Running — Verify
- [ ] `/components/ui/background-paths.tsx` exists
- [ ] Hero uses `aegis-hero-bg` (not a hardcoded colour)
- [ ] Title animates letter by letter
- [ ] CTA says "Get Early Access"
- [ ] No TypeScript errors

---
---

## COMPONENT 3 — Pricing Section (Animated Glassy Cards + WebGL Background)

### What This Does
Full dedicated pricing page with:
- A **WebGL shader canvas** rendering animated concentric rings at 60fps — automatically adapts to dark and light mode
- Three **frosted-glass pricing cards** (Free · Pro · Business) with blur effects and gradient borders
- The Pro tier is elevated with a cyan glow ring and animated "Most Popular" badge
- **RippleButton CTAs** — clicking sends a ripple wave animation across the button
- Fully responsive (stacks on mobile)
- Uses the `aegis-page-bg` system for consistent background

> **Note:** This completely replaces the old framer-motion pricing component. Delete the old pricing file before running this prompt.

### Where It Goes
`website/app/pricing/page.tsx` — dedicated pricing page.

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website for AegisTrace — a local AI agent observability 
tool. TypeScript, Tailwind CSS, shadcn/ui, App Router. Components in /components/ui.
cn() at @/lib/utils. The site uses darkMode: "class" and the aegis CSS variable 
system is in globals.css.

NOTE: If a file called pricing-container.tsx or any old pricing component exists 
in /components/ui, delete it first — it is being replaced entirely.

Do the following steps exactly:

─────────────────────────────────────────────
STEP 1: Create /components/ui/multi-type-ripple-buttons.tsx
─────────────────────────────────────────────

import React, { ReactNode, useState, useMemo, MouseEvent, CSSProperties } from 'react';

interface RippleState {
  key: number; x: number; y: number; size: number; color: string;
}

interface RippleButtonProps {
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  disabled?: boolean;
  variant?: 'default' | 'hover' | 'ghost' | 'hoverborder';
  rippleColor?: string;
  rippleDuration?: number;
  hoverBaseColor?: string;
  hoverRippleColor?: string;
  hoverBorderEffectColor?: string;
  hoverBorderEffectThickness?: string;
}

const JS_RIPPLE_KEYFRAMES = `
  @keyframes js-ripple-animation {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(1); opacity: 0; }
  }
  .animate-js-ripple-effect {
    animation: js-ripple-animation var(--ripple-duration) ease-out forwards;
  }
`;

const RippleButton: React.FC<RippleButtonProps> = ({
  children, onClick, className = '', disabled = false,
  variant = 'default', rippleColor: userProvidedRippleColor,
  rippleDuration = 600,
}) => {
  const [jsRipples, setJsRipples] = useState<RippleState[]>([]);

  const determinedJsRippleColor = useMemo(() => {
    if (userProvidedRippleColor) return userProvidedRippleColor;
    return 'var(--button-ripple-color, rgba(0,0,0,0.1))';
  }, [userProvidedRippleColor]);

  const createJsRipple = (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    const newRipple: RippleState = { key: Date.now(), x, y, size, color: determinedJsRippleColor };
    setJsRipples(prev => [...prev, newRipple]);
    setTimeout(() => setJsRipples(curr => curr.filter(r => r.key !== newRipple.key)), rippleDuration);
  };

  const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (!disabled) { createJsRipple(event); if (onClick) onClick(event); }
  };

  const jsRippleElements = (
    <div className="absolute inset-0 pointer-events-none z-[5]">
      {jsRipples.map(ripple => (
        <span
          key={ripple.key}
          className="absolute rounded-full animate-js-ripple-effect"
          style={{
            left: ripple.x, top: ripple.y, width: ripple.size, height: ripple.size,
            backgroundColor: ripple.color,
            ['--ripple-duration' as string]: `${rippleDuration}ms`,
          } as CSSProperties}
        />
      ))}
    </div>
  );

  if (variant === 'ghost') {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: JS_RIPPLE_KEYFRAMES }} />
        <button
          className={`relative border-none bg-transparent isolate overflow-hidden cursor-pointer px-4 py-2 rounded-lg text-lg ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''} ${className}`}
          onClick={handleButtonClick}
          disabled={disabled}
        >
          <span className="relative z-10 pointer-events-none">{children}</span>
          {jsRippleElements}
        </button>
      </>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: JS_RIPPLE_KEYFRAMES }} />
      <button
        className={`relative border-none overflow-hidden isolate transition-all duration-200 cursor-pointer px-4 py-2 bg-blue-600 hover:opacity-90 text-white rounded-lg ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        onClick={handleButtonClick}
        disabled={disabled}
      >
        <span className="relative z-[1] pointer-events-none">{children}</span>
        {jsRippleElements}
      </button>
    </>
  );
};

export { RippleButton };


─────────────────────────────────────────────
STEP 2: Create /components/ui/aegis-pricing.tsx
─────────────────────────────────────────────

'use client';
import React, { useRef, useEffect, useState } from 'react';
import { RippleButton } from "@/components/ui/multi-type-ripple-buttons";

const CheckIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="3"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const ShaderCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glProgramRef = useRef<WebGLProgram | null>(null);
  const glBgColorLocationRef = useRef<WebGLUniformLocation | null>(null);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const [backgroundColor, setBackgroundColor] = useState([1.0, 1.0, 1.0]);

  useEffect(() => {
    const root = document.documentElement;
    const updateColor = () => {
      setBackgroundColor(root.classList.contains('dark') ? [0, 0, 0] : [1.0, 1.0, 1.0]);
    };
    updateColor();
    const observer = new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === 'attributes' && m.attributeName === 'class') updateColor();
      }
    });
    observer.observe(root, { attributes: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const gl = glRef.current; const program = glProgramRef.current; const loc = glBgColorLocationRef.current;
    if (gl && program && loc) { gl.useProgram(program); gl.uniform3fv(loc, new Float32Array(backgroundColor)); }
  }, [backgroundColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl');
    if (!gl) return;
    glRef.current = gl;

    const vsSource = `attribute vec2 aPosition; void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }`;
    const fsSource = `
      precision highp float;
      uniform float iTime; uniform vec2 iResolution; uniform vec3 uBackgroundColor;
      mat2 rotate2d(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
      float variation(vec2 v1,vec2 v2,float strength,float speed){ return sin(dot(normalize(v1),normalize(v2))*strength+iTime*speed)/100.0; }
      vec3 paintCircle(vec2 uv,vec2 center,float rad,float width){
        vec2 diff=center-uv; float len=length(diff);
        len+=variation(diff,vec2(0.,1.),5.,2.); len-=variation(diff,vec2(1.,0.),5.,2.);
        float circle=smoothstep(rad-width,rad,len)-smoothstep(rad,rad+width,len);
        return vec3(circle);
      }
      void main(){
        vec2 uv=gl_FragCoord.xy/iResolution.xy; uv.x*=1.5; uv.x-=0.25;
        float mask=0.0; float radius=.35; vec2 center=vec2(.5);
        mask+=paintCircle(uv,center,radius,.035).r;
        mask+=paintCircle(uv,center,radius-.018,.01).r;
        mask+=paintCircle(uv,center,radius+.018,.005).r;
        vec2 v=rotate2d(iTime)*uv;
        vec3 fg=vec3(v.x,v.y,.7-v.y*v.x);
        vec3 color=mix(uBackgroundColor,fg,mask);
        color=mix(color,vec3(1.),paintCircle(uv,center,radius,.003).r);
        gl_FragColor=vec4(color,1.);
      }`;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(program); gl.useProgram(program);
    glProgramRef.current = program;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const iTimeLoc = gl.getUniformLocation(program, 'iTime');
    const iResLoc  = gl.getUniformLocation(program, 'iResolution');
    glBgColorLocationRef.current = gl.getUniformLocation(program, 'uBackgroundColor');
    gl.uniform3fv(glBgColorLocationRef.current, new Float32Array(backgroundColor));

    let animId: number;
    const render = (time: number) => {
      gl.uniform1f(iTimeLoc, time * 0.001);
      gl.uniform2f(iResLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animId = requestAnimationFrame(render);
    };
    const onResize = () => {
      canvas.width = window.innerWidth; canvas.height = window.innerHeight;
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    };
    onResize();
    window.addEventListener('resize', onResize);
    animId = requestAnimationFrame(render);
    return () => { window.removeEventListener('resize', onResize); cancelAnimationFrame(animId); };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full block z-0 bg-background" />;
};

export interface PricingCardProps {
  planName: string;
  description: string;
  price: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
  buttonVariant?: 'primary' | 'secondary';
}

export const PricingCard = ({
  planName, description, price, features, buttonText, isPopular = false, buttonVariant = 'primary'
}: PricingCardProps) => {
  const cardClasses = [
    'backdrop-blur-[14px] bg-gradient-to-br rounded-2xl shadow-xl flex-1 max-w-xs px-7 py-8',
    'flex flex-col transition-all duration-300',
    'from-black/5 to-black/0 border border-black/10',
    'dark:from-white/10 dark:to-white/5 dark:border-white/10 dark:backdrop-brightness-[0.91]',
    isPopular ? 'scale-105 relative ring-2 ring-cyan-400/20 dark:from-white/20 dark:to-white/10 dark:border-cyan-400/30 shadow-2xl' : '',
  ].join(' ');

  const buttonClasses = [
    'mt-auto w-full py-2.5 rounded-xl font-semibold text-[14px] transition',
    buttonVariant === 'primary'
      ? 'bg-cyan-400 hover:bg-cyan-300 text-foreground'
      : 'bg-black/10 hover:bg-black/20 text-foreground border border-black/20 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white dark:border-white/20',
  ].join(' ');

  return (
    <div className={cardClasses.trim()}>
      {isPopular && (
        <div className="absolute -top-4 right-4 px-3 py-1 text-[12px] font-semibold rounded-full bg-cyan-400 text-foreground dark:text-black">
          Most Popular
        </div>
      )}
      <div className="mb-3">
        <h2 className="text-[40px] font-extralight tracking-[-0.03em] text-foreground">{planName}</h2>
        <p className="text-[15px] text-foreground/70 mt-1">{description}</p>
      </div>
      <div className="my-6 flex items-baseline gap-2">
        <span className="text-[48px] font-extralight text-foreground">${price}</span>
        <span className="text-[14px] text-foreground/70">/mo</span>
      </div>
      <div className="w-full mb-5 h-px bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.1)_50%,transparent)] dark:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.15)_50%,transparent)]" />
      <ul className="flex flex-col gap-2.5 text-[14px] text-foreground/90 mb-6">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2.5">
            <CheckIcon className="text-cyan-400 w-4 h-4 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <RippleButton className={buttonClasses.trim()}>{buttonText}</RippleButton>
    </div>
  );
};

interface AegisPricingPageProps {
  title: React.ReactNode;
  subtitle: React.ReactNode;
  plans: PricingCardProps[];
  showAnimatedBackground?: boolean;
}

export const AegisPricingPage = ({
  title, subtitle, plans, showAnimatedBackground = true,
}: AegisPricingPageProps) => {
  return (
    <div className="aegis-page-bg text-foreground min-h-screen w-full overflow-x-hidden">
      {showAnimatedBackground && <ShaderCanvas />}
      <main className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <div className="w-full max-w-5xl mx-auto text-center mb-16">
          <h1 className="text-[48px] md:text-[64px] font-extralight leading-tight tracking-[-0.03em] bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-cyan-500 to-blue-600 dark:from-white dark:via-cyan-300 dark:to-blue-400">
            {title}
          </h1>
          <p className="mt-4 text-[16px] md:text-[20px] text-foreground/70 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 md:gap-6 justify-center items-center w-full max-w-4xl">
          {plans.map((plan) => <PricingCard key={plan.planName} {...plan} />)}
        </div>
      </main>
    </div>
  );
};


─────────────────────────────────────────────
STEP 3: Create/replace website/app/pricing/page.tsx
─────────────────────────────────────────────

"use client"
import { AegisPricingPage, PricingCardProps } from "@/components/ui/aegis-pricing"

const PLANS: PricingCardProps[] = [
  {
    planName: "Free",
    description: "Start monitoring your agents with zero commitment.",
    price: "0",
    features: [
      "Up to 1,000 traces / month",
      "7-day trace history",
      "Basic anomaly scoring",
      "LangChain integration",
      "Community support",
    ],
    buttonText: "Get Started Free",
    buttonVariant: "secondary",
    isPopular: false,
  },
  {
    planName: "Pro",
    description: "Everything you need for production AI agents.",
    price: "49",
    features: [
      "Unlimited traces",
      "90-day history",
      "Full anomaly detection",
      "One-click kill switch",
      "Compliance PDF reports",
      "Email & Slack alerts",
      "Up to 10 agents",
    ],
    buttonText: "Start Pro Trial",
    buttonVariant: "primary",
    isPopular: true,
  },
  {
    planName: "Business",
    description: "For teams running AI at scale.",
    price: "299",
    features: [
      "Everything in Pro",
      "Unlimited agents",
      "365-day history",
      "Custom thresholds",
      "SOC2 + GDPR templates",
      "Dedicated support",
      "SLA guarantee",
    ],
    buttonText: "Contact Sales",
    buttonVariant: "primary",
    isPopular: false,
  },
]

export default function PricingPage() {
  return (
    <AegisPricingPage
      title={<>Simple, <span className="text-cyan-400">Transparent</span> Pricing</>}
      subtitle="Start free. Scale when you need to. No credit card required."
      plans={PLANS}
      showAnimatedBackground={true}
    />
  )
}


─────────────────────────────────────────────
STEP 4: Add CSS variables for ripple button
─────────────────────────────────────────────

In globals.css, inside :root add:
  --button-ripple-color: oklch(0.145 0 0 / 0.3);

In globals.css, inside .dark add:
  --button-ripple-color: oklch(0.985 0 0 / 0.5);


─────────────────────────────────────────────
STEP 5: Verify
─────────────────────────────────────────────

Go to /pricing and confirm:
- WebGL animated ring plays in the background at 60fps
- Background shader colour matches dark/light mode automatically
- Three frosted-glass cards side by side (stacked on mobile)
- Pro card is elevated with cyan ring + "Most Popular" badge
- Clicking any CTA button triggers a ripple wave
- Feature list items have cyan check icons
- No TypeScript errors
```

---

### After Running — Verify
- [ ] `/components/ui/multi-type-ripple-buttons.tsx` exists
- [ ] `/components/ui/aegis-pricing.tsx` exists
- [ ] Old `pricing-container.tsx` deleted (if it existed)
- [ ] `/app/pricing/page.tsx` uses `AegisPricingPage`
- [ ] WebGL shader plays in background
- [ ] Free · Pro · Business cards render
- [ ] Pro card has "Most Popular" badge + cyan ring
- [ ] RippleButton works on all CTAs
- [ ] No TypeScript errors

---
---

## COMPONENT 4 — Feature Cards with Meteor Effect

### What This Does
Shooting-star meteor streaks that rain across feature cards. Used on the homepage "Why AegisTrace" section and on the `/features` dedicated page. Each card has a dark card background with animated meteors flying diagonally across the surface — a premium space-tech effect that fits AegisTrace's brand.

### Where It Goes
- `website/app/page.tsx` — "Why AegisTrace" 3-card section below the hero
- `website/app/features/page.tsx` — full 9-card feature grid

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website for AegisTrace. TypeScript, Tailwind CSS, 
shadcn/ui, App Router. Components in /components/ui. cn() at @/lib/utils.
The aegis CSS variable system is in globals.css. lucide-react is installed.

Do the following steps exactly:

─────────────────────────────────────────────
STEP 1: Add meteor animation to tailwind.config.ts
─────────────────────────────────────────────

Open tailwind.config.ts and add to the extend section:

extend: {
  animation: {
    "meteor-effect": "meteor 5s linear infinite",
  },
  keyframes: {
    meteor: {
      "0%":   { transform: "rotate(215deg) translateX(0)",      opacity: "1" },
      "70%":  { opacity: "1" },
      "100%": { transform: "rotate(215deg) translateX(-500px)", opacity: "0" },
    },
  },
},


─────────────────────────────────────────────
STEP 2: Create /components/ui/meteors.tsx
─────────────────────────────────────────────

import { cn } from "@/lib/utils";
import React from "react";

export const Meteors = ({
  number,
  className,
}: {
  number?: number;
  className?: string;
}) => {
  const meteors = new Array(number || 20).fill(true);
  return (
    <>
      {meteors.map((el, idx) => (
        <span
          key={"meteor" + idx}
          className={cn(
            "animate-meteor-effect absolute top-1/2 left-1/2 h-0.5 w-0.5 rounded-[9999px] bg-slate-500 shadow-[0_0_0_1px_#ffffff10] rotate-[215deg]",
            "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[50px] before:h-[1px] before:bg-gradient-to-r before:from-[#64748b] before:to-transparent",
            className
          )}
          style={{
            top: 0,
            left: Math.floor(Math.random() * (400 - -400) + -400) + "px",
            animationDelay: Math.random() * (0.8 - 0.2) + 0.2 + "s",
            animationDuration: Math.floor(Math.random() * (10 - 2) + 2) + "s",
          }}
        />
      ))}
    </>
  );
};


─────────────────────────────────────────────
STEP 3: Create /components/ui/aegis-feature-card.tsx
─────────────────────────────────────────────

import React from "react";
import { Meteors } from "@/components/ui/meteors";
import { cn } from "@/lib/utils";

export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  meteorCount?: number;
}

export function FeatureCard({
  icon, title, description, className, meteorCount = 15,
}: FeatureCardProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl", className)}>
      {/* Glow backdrop */}
      <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-violet-600/20 to-cyan-600/20 transform scale-[0.80] rounded-full blur-3xl" />

      {/* Card body */}
      <div className="relative shadow-xl bg-[rgb(var(--aegis-bg-card))] border border-[rgb(var(--aegis-bg-border))] px-6 py-8 h-full overflow-hidden rounded-2xl flex flex-col justify-end items-start">
        {/* Icon */}
        <div className="h-8 w-8 rounded-full border border-[rgb(var(--aegis-bg-border))] flex items-center justify-center mb-4 text-[rgb(var(--aegis-accent))]">
          {icon}
        </div>

        <h3 className="font-semibold text-lg text-[rgb(var(--aegis-text-primary))] mb-3 relative z-50">
          {title}
        </h3>

        <p className="text-sm text-[rgb(var(--aegis-text-muted))] relative z-50 leading-relaxed">
          {description}
        </p>

        {/* Meteor shooting-star effect */}
        <Meteors number={meteorCount} />
      </div>
    </div>
  );
}


─────────────────────────────────────────────
STEP 4: Add "Why AegisTrace" section to homepage
─────────────────────────────────────────────

In website/app/page.tsx, add these imports:
  import { FeatureCard } from "@/components/ui/aegis-feature-card"
  import { Eye, ShieldCheck, FileText } from "lucide-react"

After the BackgroundPaths hero section, add:

<section className="aegis-section-alt py-24 px-6">
  <div className="max-w-5xl mx-auto">
    <div className="text-center mb-16">
      <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[rgb(var(--aegis-text-muted))] mb-3">
        Why AegisTrace
      </p>
      <h2 className="text-3xl sm:text-4xl font-light text-[rgb(var(--aegis-text-primary))]">
        Built for AI engineers who care about control
      </h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <FeatureCard
        icon={<Eye className="w-4 h-4" />}
        title="Complete Trace Visibility"
        description="Every decision your agent makes — every prompt, every tool call, every reasoning step — captured with cryptographic integrity."
        meteorCount={12}
      />
      <FeatureCard
        icon={<ShieldCheck className="w-4 h-4" />}
        title="Real-Time Anomaly Detection"
        description="Rule-based and ML scoring flags prompt injection, data exfiltration, shell commands, and other threats the moment they appear."
        meteorCount={12}
      />
      <FeatureCard
        icon={<FileText className="w-4 h-4" />}
        title="One-Click Compliance Reports"
        description="Generate SOC2 and GDPR-ready audit reports instantly. Prove to insurers and clients exactly what your agent did and when."
        meteorCount={12}
      />
    </div>
  </div>
</section>


─────────────────────────────────────────────
STEP 5: Build the full /features page
─────────────────────────────────────────────

Replace website/app/features/page.tsx with this:

import { FeatureCard } from "@/components/ui/aegis-feature-card"
import {
  Eye, ShieldCheck, FileText, Zap, Lock, GitBranch,
  BarChart2, Terminal, Globe
} from "lucide-react"

const FEATURES = [
  {
    icon: <Eye className="w-4 h-4" />,
    title: "Full Cognitive Trace",
    description: "Captures every prompt received, reasoning chain, model used, and output produced. Nothing is hidden.",
  },
  {
    icon: <ShieldCheck className="w-4 h-4" />,
    title: "ML Anomaly Detection",
    description: "DistilBERT-based classifier trained to detect prompt injection, exfiltration, and shell injection in milliseconds.",
  },
  {
    icon: <Zap className="w-4 h-4" />,
    title: "Instant Kill Switch",
    description: "Stop a rogue agent mid-execution with one API call or one button click in the dashboard.",
  },
  {
    icon: <FileText className="w-4 h-4" />,
    title: "Compliance Reports",
    description: "Auto-generate SOC2, GDPR, and custom audit reports as cryptographically signed PDFs.",
  },
  {
    icon: <Lock className="w-4 h-4" />,
    title: "100% Local & Private",
    description: "Zero telemetry. Zero cloud. Your traces never leave your machine. Perfect for regulated industries.",
  },
  {
    icon: <GitBranch className="w-4 h-4" />,
    title: "Framework Agnostic",
    description: "Works with LangChain, AutoGen, CrewAI, and any Python-based agent via a two-line integration.",
  },
  {
    icon: <BarChart2 className="w-4 h-4" />,
    title: "Real-Time Dashboard",
    description: "Live WebSocket feed shows every trace as it arrives. Anomalies highlighted instantly.",
  },
  {
    icon: <Terminal className="w-4 h-4" />,
    title: "Developer First",
    description: "pip install aegistrace. Add one decorator. That is it. No YAML, no config files, no DevOps.",
  },
  {
    icon: <Globe className="w-4 h-4" />,
    title: "REST & WebSocket API",
    description: "Query traces, set thresholds, and manage agents programmatically via a fully documented API.",
  },
]

export default function FeaturesPage() {
  return (
    <main className="min-h-screen aegis-page-bg">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[rgb(var(--aegis-text-muted))] mb-3">
            Everything Included
          </p>
          <h1 className="text-4xl sm:text-5xl font-light text-[rgb(var(--aegis-text-primary))] mb-4">
            Features
          </h1>
          <p className="text-lg text-[rgb(var(--aegis-text-muted))] max-w-xl mx-auto">
            Every tool you need to understand and control your AI agents in production.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              meteorCount={10}
            />
          ))}
        </div>
      </div>
    </main>
  )
}


─────────────────────────────────────────────
STEP 6: Verify
─────────────────────────────────────────────

Run dev server and confirm:
- / (homepage): 3 meteor cards appear in "Why AegisTrace" section
- /features: 9 meteor cards in a 3-column grid
- Meteors animate diagonally across each card
- Cards use aegis-card-bg colours (consistent with design system)
- Glow effect visible behind each card
- lucide-react icons render in each card
- No TypeScript errors
```

---

### After Running — Verify
- [ ] `tailwind.config.ts` has `meteor-effect` animation + keyframes
- [ ] `/components/ui/meteors.tsx` exists
- [ ] `/components/ui/aegis-feature-card.tsx` exists
- [ ] Homepage shows 3 meteor cards below hero
- [ ] `/features` shows 9 meteor cards in a 3-column grid
- [ ] Meteor animations play on all cards
- [ ] No TypeScript errors

---
---

## COMPONENT 5 — Footer (Spacious, Clean Redesign)

### What This Does
Completely replaces the old cluttered footer. The new footer is spacious and airy with clear visual hierarchy:

**What was wrong with the old footer:**
- shadcn Switch, Tooltip, Input, Textarea crammed in together
- Dark mode toggle inside the footer (moved to Navbar instead)
- Links had barely any vertical space between them
- No clear separation between the newsletter and the links

**What the new footer does instead:**
- **Brand column** — logo, one-line tagline, green "zero telemetry" privacy callout, 3 social icon buttons
- **Three link columns** — Product / Developers / Company — each with uppercase category label and `gap-3.5` between links
- **Newsletter strip** — its own clearly bordered row with generous `py-10` breathing room, completely separate from the links
- **Bottom bar** — one line: copyright left, Privacy / Terms / GitHub right. Nothing else.
- Dark mode toggle **removed** from footer — it lives in the Navbar
- No shadcn Input, Switch, Tooltip, or Textarea imports at all

### Where It Goes
`website/app/layout.tsx` — replaces old footer, appears on every page.

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website for AegisTrace. TypeScript, Tailwind CSS,
shadcn/ui, App Router. Components in /components/ui. cn() at @/lib/utils.
lucide-react is installed. The aegis CSS variable system is in globals.css.

The old footer-section.tsx used shadcn Input, Switch, Textarea, Tooltip and 
had a dark mode toggle. I want it completely replaced with a cleaner, more 
spacious layout that has NO dark mode toggle (that is now in the Navbar).

Do the following steps exactly:

─────────────────────────────────────────────
STEP 1: Replace /components/ui/footer-section.tsx entirely
─────────────────────────────────────────────

Delete everything in the current footer-section.tsx and replace with:

"use client"
import React, { useState } from "react"
import Link from "next/link"
import { Shield, Twitter, Github, Linkedin, Send, ArrowUpRight } from "lucide-react"

const FOOTER_LINKS = {
  Product: [
    { label: "Features",  href: "/features"  },
    { label: "Pricing",   href: "/pricing"   },
    { label: "Changelog", href: "/changelog" },
    { label: "Roadmap",   href: "/changelog" },
    { label: "Status",    href: "#"          },
  ],
  Developers: [
    { label: "Docs",         href: "/docs" },
    { label: "Quick Start",  href: "/docs" },
    { label: "API Reference",href: "/docs" },
    { label: "GitHub",       href: "https://github.com/yourusername/aegistrace", external: true },
    { label: "PyPI Package", href: "https://pypi.org/project/aegistrace",        external: true },
  ],
  Company: [
    { label: "About",   href: "#"                           },
    { label: "Waitlist",href: "/waitlist"                   },
    { label: "Privacy", href: "/privacy"                    },
    { label: "Terms",   href: "/terms"                      },
    { label: "Contact", href: "mailto:hello@aegistrace.dev" },
  ],
}

const SOCIAL_LINKS = [
  { icon: Twitter,  label: "Twitter",  href: "https://twitter.com"  },
  { icon: Github,   label: "GitHub",   href: "https://github.com/yourusername/aegistrace" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
]

export function Footerdemo() {
  const [email, setEmail]       = useState("")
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
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand column */}
          <div className="flex flex-col gap-6">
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
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[rgb(var(--aegis-bg-card))] border border-[rgb(var(--aegis-bg-border))] w-fit">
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
              <ul className="flex flex-col gap-3.5">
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
        <div className="py-10 border-t border-[rgb(var(--aegis-bg-border))]">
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
        <div className="py-6 border-t border-[rgb(var(--aegis-bg-border))] flex flex-col sm:flex-row items-center justify-between gap-3">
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
              href="https://github.com/yourusername/aegistrace"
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


─────────────────────────────────────────────
STEP 2: Update layout.tsx
─────────────────────────────────────────────

Open website/app/layout.tsx:
- Add: import { Footerdemo } from "@/components/ui/footer-section"
- Remove ALL old shadcn-only imports (Input, Label, Switch, Textarea, 
  TooltipProvider etc.) that were only used in the old footer
- Final body must be:

<body className="aegis-page-bg antialiased">
  <Navbar />
  {children}
  <Footerdemo />
</body>


─────────────────────────────────────────────
STEP 3: Verify
─────────────────────────────────────────────

Run dev server and confirm:
- Footer appears at the bottom of EVERY page
- Brand column: logo + tagline + green privacy callout + 3 social icons
- Three link columns: Product | Developers | Company
- Each column has uppercase label and gap-3.5 between every link
- Newsletter strip is its own clearly bordered row (py-10)
- Bottom bar: copyright left — Privacy / Terms / Open Source right
- External links show ArrowUpRight on hover
- Submit shows success message
- NO dark mode toggle anywhere in the footer
- Mobile: all columns stack to single column
- No unused shadcn imports in layout.tsx
- No TypeScript errors
```

---

### After Running — Verify
- [ ] `/components/ui/footer-section.tsx` fully replaced
- [ ] Brand column has logo + tagline + privacy callout + socials
- [ ] Three link columns with uppercase category labels
- [ ] `gap-3.5` between each link (generous, not cramped)
- [ ] Newsletter strip has its own `py-10` bordered row
- [ ] Bottom bar is clean and minimal
- [ ] No dark mode toggle in footer
- [ ] Mobile stacks cleanly to single column
- [ ] No unused imports in `layout.tsx`
- [ ] No TypeScript errors

---
---

## Final Check — Complete Site

After running all 5 prompts in order, verify the full site:

```
✅ Every section has its own dedicated URL
   / · /features · /pricing · /docs · /waitlist · /changelog · /privacy · /terms

✅ All pages share identical aegis-page-bg background in dark AND light mode

✅ EVERY PAGE — Navbar
   - Transparent at top → frosted glass on scroll
   - Logo: violet shield + AegisTrace branding
   - Active link highlighted violet
   - Animated hamburger ↔ X on mobile (portal menu)
   - "Get Early Access" links to /waitlist

✅ / — Homepage
   - BackgroundPaths hero: "Know What Your Agent Did" (letter-by-letter)
   - "Why AegisTrace" section: 3 meteor feature cards

✅ /features
   - 9 feature cards in a 3-column grid with meteor animations

✅ /pricing
   - WebGL animated ring shader in background
   - 3 frosted-glass cards: Free · Pro · Business (real AegisTrace prices)
   - Pro card elevated with cyan ring + "Most Popular" badge
   - RippleButton on every CTA

✅ EVERY PAGE — Footer
   - Brand: logo + tagline + privacy callout + social icons
   - 3 link columns: Product | Developers | Company
   - Generous spacing between every link (gap-3.5)
   - Newsletter strip in its own clearly bordered row
   - Bottom bar: copyright + Privacy / Terms / GitHub — nothing else
   - No dark mode toggle, no Switch, no Tooltip clutter
   - Clean and spacious on mobile

✅ No TypeScript errors
✅ No console errors
```

---

## Complete File Map

```
website/
├── app/
│   ├── layout.tsx              ← Navbar + Footerdemo in body
│   ├── globals.css             ← aegis CSS variables + meteor keyframes
│   ├── page.tsx                ← Hero (BackgroundPaths) + Why section (meteor cards)
│   ├── features/page.tsx       ← 9 feature meteor cards
│   ├── pricing/page.tsx        ← WebGL shader + 3 glassy pricing cards
│   ├── docs/page.tsx           ← Placeholder
│   ├── waitlist/page.tsx       ← Placeholder
│   ├── changelog/page.tsx      ← Placeholder
│   ├── privacy/page.tsx        ← Placeholder
│   └── terms/page.tsx          ← Placeholder
│
└── components/ui/
    ├── use-scroll.tsx                 ← Nav dep: scroll position hook
    ├── menu-toggle-icon.tsx           ← Nav dep: animated hamburger SVG
    ├── navbar.tsx                     ← Component 1: sticky nav
    ├── background-paths.tsx           ← Component 2: animated SVG hero
    ├── multi-type-ripple-buttons.tsx  ← Pricing dep: ripple CTA buttons
    ├── aegis-pricing.tsx              ← Component 3: WebGL + glassy cards
    ├── meteors.tsx                    ← Cards dep: shooting star effect
    ├── aegis-feature-card.tsx         ← Component 4: meteor feature cards
    ├── footer-section.tsx             ← Component 5: spacious footer
    └── button.tsx                     ← Shared shadcn button
```

---

*Run prompts in order: Step 0 → 1 → 2 → 3 → 4 → 5. Verify the checklist after each one before moving to the next.*