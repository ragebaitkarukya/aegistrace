# AegisTrace Website — UI Components Integration Guide
**File:** ui-components.md  
**Purpose:** Paste these prompts into any AI (Claude, Cursor, Copilot) to add each UI component to the website exactly as specified.  
**Order:** Background → Pricing → Footer  
**Project:** `/website` folder (Next.js 14 + TypeScript + Tailwind)

---

## Before You Start — One-Time Setup

Run this in your `/website` folder before adding any components:

```bash
# Install all dependencies needed by all 3 components at once
npm install framer-motion @radix-ui/react-slot @radix-ui/react-label @radix-ui/react-switch @radix-ui/react-tooltip class-variance-authority lucide-react

# Initialize shadcn (if not already done)
npx shadcn-ui@latest init
```

When shadcn asks:
- TypeScript: **Yes**
- Style: **Default**
- Base color: **Slate**
- CSS variables: **Yes**
- Components location: **@/components/ui**

---

## COMPONENT 1 — Animated Background (Hero Section)

### What This Does
Adds a full-screen animated hero with floating SVG path lines, a large animated title, and a CTA button. This is the **first thing visitors see** on the homepage.

### Where It Goes
`website/app/page.tsx` — replaces the current hero section.

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website with TypeScript, Tailwind CSS, and shadcn/ui.
The project uses the App Router. Components live in /components/ui.
The @/lib/utils file already exists with the cn() helper.

Do the following steps exactly:

STEP 1: Create the file /components/ui/background-paths.tsx with this exact code:

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

function FloatingPaths({ position }: { position: number }) {
    const paths = Array.from({ length: 36 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
            380 - i * 5 * position
        } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
            152 - i * 5 * position
        } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
            684 - i * 5 * position
        } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
        color: `rgba(15,23,42,${0.1 + i * 0.03})`,
        width: 0.5 + i * 0.03,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            <svg
                className="w-full h-full text-slate-950 dark:text-white"
                viewBox="0 0 696 316"
                fill="none"
            >
                <title>Background Paths</title>
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="currentColor"
                        strokeWidth={path.width}
                        strokeOpacity={0.1 + path.id * 0.03}
                        initial={{ pathLength: 0.3, opacity: 0.6 }}
                        animate={{
                            pathLength: 1,
                            opacity: [0.3, 0.6, 0.3],
                            pathOffset: [0, 1, 0],
                        }}
                        transition={{
                            duration: 20 + Math.random() * 10,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}

export function BackgroundPaths({
    title = "Background Paths",
}: {
    title?: string;
}) {
    const words = title.split(" ");

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white dark:bg-neutral-950">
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
                            <span
                                key={wordIndex}
                                className="inline-block mr-4 last:mr-0"
                            >
                                {word.split("").map((letter, letterIndex) => (
                                    <motion.span
                                        key={`${wordIndex}-${letterIndex}`}
                                        initial={{ y: 100, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{
                                            delay:
                                                wordIndex * 0.1 +
                                                letterIndex * 0.03,
                                            type: "spring",
                                            stiffness: 150,
                                            damping: 25,
                                        }}
                                        className="inline-block text-transparent bg-clip-text 
                                        bg-gradient-to-r from-neutral-900 to-neutral-700/80 
                                        dark:from-white dark:to-white/80"
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </span>
                        ))}
                    </h1>

                    <div
                        className="inline-block group relative bg-gradient-to-b from-black/10 to-white/10 
                        dark:from-white/10 dark:to-black/10 p-px rounded-2xl backdrop-blur-lg 
                        overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                        <Button
                            variant="ghost"
                            className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md 
                            bg-white/95 hover:bg-white/100 dark:bg-black/95 dark:hover:bg-black/100 
                            text-black dark:text-white transition-all duration-300 
                            group-hover:-translate-y-0.5 border border-black/10 dark:border-white/10
                            hover:shadow-md dark:hover:shadow-neutral-800/50"
                        >
                            <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                                Discover Excellence
                            </span>
                            <span
                                className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 
                                transition-all duration-300"
                            >
                                →
                            </span>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}


STEP 2: Create the file /components/ui/button.tsx with this exact code
(only if it doesn't already exist):

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }


STEP 3: In the file website/app/page.tsx, do the following:
- Add this import at the top of the file:
  import { BackgroundPaths } from "@/components/ui/background-paths"
- Replace the entire existing hero section (the first visible section on the page,
  typically containing a headline, subheadline, and CTA buttons) with this:
  <BackgroundPaths title="Know What Your Agent Did" />
- Keep all other sections below it exactly as they are
- Do not remove the navbar

STEP 4: Run the dev server and confirm the animated background renders 
on the homepage without TypeScript errors.
```

---

### After Running The Prompt — Verify

- [ ] `/components/ui/background-paths.tsx` file exists
- [ ] `/components/ui/button.tsx` file exists
- [ ] Homepage shows animated SVG path lines in background
- [ ] Title animates letter by letter on load
- [ ] CTA button renders and has hover animation
- [ ] No TypeScript errors in terminal

---

---

## COMPONENT 2 — Pricing Section

### What This Does
Adds a full interactive pricing section with 3 tiers (Free, Pro, Business), a monthly/yearly toggle that animates prices, 3D card tilt effects on hover, animated background particles, and a "Save 20%" badge on yearly toggle.

### Where It Goes
`website/app/pricing/page.tsx` — the full pricing page, AND optionally as a section in `website/app/page.tsx` as a preview.

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website with TypeScript, Tailwind CSS, and shadcn/ui.
The project uses the App Router. Components live in /components/ui.
The @/lib/utils file already exists with the cn() helper.

Do the following steps exactly:

STEP 1: Create the file /components/ui/pricing-container.tsx with this exact code:

"use client"
import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, animate } from 'framer-motion'
import { cn } from '@/lib/utils';

interface PricingProps {
    title?: string;
    plans: PricingPlan[];
    className?: string;
}

interface PricingPlan {
    name: string;
    monthlyPrice: number;
    yearlyPrice: number;
    features: string[];
    isPopular?: boolean;
    accent: string;
    rotation?: number;
}

const Counter = ({ from, to }: { from: number; to: number }) => {
    const nodeRef = useRef<HTMLSpanElement>(null);
    React.useEffect(() => {
        const node = nodeRef.current;
        if (!node) return;
        const controls = animate(from, to, {
            duration: 1,
            onUpdate(value) {
                node.textContent = value.toFixed(0);
            },
        });
        return () => controls.stop();
    }, [from, to]);
    return <span ref={nodeRef} />;
};

const PricingHeader = ({ title }: { title: string }) => (
    <div className="text-center mb-8 sm:mb-12 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block"
        >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 
                bg-gradient-to-r from-white to-gray-100 px-8 py-4 rounded-xl border-4 border-black
                shadow-[8px_8px_0px_0px_rgba(0,0,0,0.9),_15px_15px_15px_-3px_rgba(0,0,0,0.1)]
                transform transition-transform hover:translate-x-1 hover:translate-y-1 mb-3 relative
                before:absolute before:inset-0 before:bg-white/50 before:rounded-xl before:blur-sm before:-z-10">
                {title}
            </h1>
            <motion.div
                className="h-2 bg-gradient-to-r from-black via-gray-600 to-black rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 }}
            />
        </motion.div>
    </div>
);

const PricingToggle = ({ isYearly, onToggle }: { isYearly: boolean; onToggle: () => void }) => (
    <div className="flex justify-center items-center gap-4 mb-8 relative z-10">
        <span className={`text-gray-600 font-medium ${!isYearly ? 'text-black' : ''}`}>Monthly</span>
        <motion.button
            className="w-16 h-8 flex items-center bg-gray-200 rounded-full p-1 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]"
            onClick={onToggle}
        >
            <motion.div
                className="w-6 h-6 bg-white rounded-full border-2 border-black"
                animate={{ x: isYearly ? 32 : 0 }}
            />
        </motion.button>
        <span className={`text-gray-600 font-medium ${isYearly ? 'text-black' : ''}`}>Yearly</span>
        {isYearly && (
            <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-green-500 font-medium text-sm"
            >
                Save 20%
            </motion.span>
        )}
    </div>
);

const BackgroundEffects = () => (
    <>
        <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-black/5 rounded-full"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, Math.random() * 20 - 10, 0],
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
        <div className="absolute inset-0" style={{
            backgroundImage: "linear-gradient(#00000008 1px, transparent 1px), linear-gradient(90deg, #00000008 1px, transparent 1px)",
            backgroundSize: "16px 16px"
        }} />
    </>
);

const PricingCard = ({
    plan,
    isYearly,
    index
}: {
    plan: PricingPlan;
    isYearly: boolean;
    index: number
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 15, stiffness: 150 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

    const currentPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    const previousPrice = !isYearly ? plan.yearlyPrice : plan.monthlyPrice;

    return (
        <motion.div
            ref={cardRef}
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            style={{
                rotateX,
                rotateY,
                perspective: 1000,
            }}
            onMouseMove={(e) => {
                if (!cardRef.current) return;
                const rect = cardRef.current.getBoundingClientRect();
                const centerX = rect.x + rect.width / 2;
                const centerY = rect.y + rect.height / 2;
                mouseX.set((e.clientX - centerX) / rect.width);
                mouseY.set((e.clientY - centerY) / rect.height);
            }}
            onMouseLeave={() => {
                mouseX.set(0);
                mouseY.set(0);
            }}
            className={`relative w-full bg-white rounded-xl p-6 border-3 border-black
                shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
                hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.9)]
                transition-all duration-200`}
        >
            <motion.div
                className={cn(
                    `absolute -top-4 -right-4 w-16 h-16 
                    rounded-full flex items-center justify-center border-2 border-black
                    shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)]`
                    , plan.accent)}
                animate={{
                    rotate: [0, 10, 0, -10, 0],
                    scale: [1, 1.1, 0.9, 1.1, 1],
                    y: [0, -5, 5, -3, 0]
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: [0.76, 0, 0.24, 1]
                }}
            >
                <div className="text-center text-white">
                    <div className="text-lg font-black">$
                        <Counter from={previousPrice} to={currentPrice} />
                    </div>
                    <div className="text-[10px] font-bold">/{isYearly ? 'yr' : 'mo'}</div>
                </div>
            </motion.div>

            <div className="mb-4">
                <h3 className="text-xl font-black text-black mb-2">{plan.name}</h3>
                {plan.isPopular && (
                    <motion.span
                        className={cn(
                            `inline-block px-3 py-1 text-white
                            font-bold rounded-md text-xs border-2 border-black
                            shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]`
                            , plan.accent)}
                        animate={{
                            y: [0, -3, 0],
                            scale: [1, 1.05, 1]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity
                        }}
                    >
                        POPULAR
                    </motion.span>
                )}
            </div>

            <div className="space-y-2 mb-4">
                {plan.features.map((feature, i) => (
                    <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{
                            x: 5,
                            scale: 1.02,
                            transition: { type: "spring", stiffness: 400 }
                        }}
                        className={`flex items-center gap-2 p-2 bg-gray-50 rounded-md border-2 border-black
                            shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]`}
                    >
                        <motion.span
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            className={cn(
                                `w-5 h-5 rounded-md flex items-center justify-center
                                text-white font-bold text-xs border border-black
                                shadow-[1px_1px_0px_0px_rgba(0,0,0,0.9)]`
                                , plan.accent)}
                        >
                            ✓
                        </motion.span>
                        <span className="text-black font-bold text-sm">{feature}</span>
                    </motion.div>
                ))}
            </div>

            <motion.button
                className={cn(
                    `w-full py-2 rounded-lg text-white font-black text-sm
                    border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)]
                    hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.9)]
                    active:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.9)]
                    transition-all duration-200`
                    , plan.accent)}
                whileHover={{
                    scale: 1.02,
                    transition: { duration: 0.2 }
                }}
                whileTap={{
                    scale: 0.95,
                    rotate: [-1, 1, 0],
                }}
            >
                GET STARTED →
            </motion.button>
        </motion.div>
    );
};

export const PricingContainer = ({ title = "Pricing Plans", plans, className = "" }: PricingProps) => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <div className={`min-h-screen bg-[#f0f0f0] p-4 sm:p-6 lg:p-8 relative overflow-hidden rounded-[12px] ${className}`}>
            <PricingHeader title={title} />
            <PricingToggle isYearly={isYearly} onToggle={() => setIsYearly(!isYearly)} />
            <BackgroundEffects />
            <div className="w-[100%] max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                {plans.map((plan, index) => (
                    <PricingCard
                        key={plan.name}
                        plan={plan}
                        isYearly={isYearly}
                        index={index}
                    />
                ))}
            </div>
        </div>
    );
};


STEP 2: Create or replace the file website/app/pricing/page.tsx with this exact content:

"use client"
import { PricingContainer } from "@/components/ui/pricing-container"

interface PricingPlan {
    name: string;
    monthlyPrice: number;
    yearlyPrice: number;
    features: string[];
    isPopular?: boolean;
    accent: string;
    rotation?: number;
}

const AEGISTRACE_PLANS: PricingPlan[] = [
    {
        name: "Free",
        monthlyPrice: 0,
        yearlyPrice: 0,
        features: [
            "Up to 1,000 traces/month",
            "7-day trace history",
            "Basic anomaly scoring",
            "LangChain integration",
            "Community support"
        ],
        isPopular: false,
        accent: "bg-slate-600",
        rotation: -2
    },
    {
        name: "Pro",
        monthlyPrice: 49,
        yearlyPrice: 490,
        features: [
            "Unlimited traces",
            "90-day history",
            "Full anomaly detection",
            "Agent kill switch",
            "Compliance PDF reports",
            "Email alerts",
            "3 agents monitored"
        ],
        isPopular: true,
        accent: "bg-violet-600",
        rotation: 1
    },
    {
        name: "Business",
        monthlyPrice: 299,
        yearlyPrice: 2990,
        features: [
            "Everything in Pro",
            "Unlimited agents",
            "365-day history",
            "Custom thresholds",
            "Slack webhooks",
            "SOC2 + GDPR templates",
            "Priority support"
        ],
        isPopular: false,
        accent: "bg-indigo-700",
        rotation: 2
    }
];

export default function PricingPage() {
    return (
        <main className="min-h-screen py-20 px-4">
            <PricingContainer
                title="Simple, Transparent Pricing"
                plans={AEGISTRACE_PLANS}
            />
        </main>
    )
}


STEP 3: In website/app/page.tsx, add the pricing section preview:
- Add this import at the top: import { PricingContainer } from "@/components/ui/pricing-container"
- After the features grid section and before the waitlist CTA section,
  add this JSX block:

<section id="pricing" className="py-20 px-4">
  <PricingContainer
    title="Simple, Transparent Pricing"
    plans={[
      {
        name: "Free",
        monthlyPrice: 0,
        yearlyPrice: 0,
        features: ["1,000 traces/month", "7-day history", "Basic anomaly scoring", "Community support"],
        isPopular: false,
        accent: "bg-slate-600"
      },
      {
        name: "Pro",
        monthlyPrice: 49,
        yearlyPrice: 490,
        features: ["Unlimited traces", "90-day history", "Kill switch", "Compliance reports", "Email alerts"],
        isPopular: true,
        accent: "bg-violet-600"
      },
      {
        name: "Business",
        monthlyPrice: 299,
        yearlyPrice: 2990,
        features: ["Everything in Pro", "Unlimited agents", "SOC2 + GDPR", "Slack webhooks", "Priority support"],
        isPopular: false,
        accent: "bg-indigo-700"
      }
    ]}
  />
</section>

STEP 4: Update website/app/pricing/page.tsx to link the "GET STARTED →" buttons:
- Free plan button → scrolls to or links to the GitHub repo
- Pro plan button → links to /waitlist or triggers Stripe checkout
- Business plan button → links to /waitlist or triggers Stripe checkout
(Use href or onClick depending on implementation)

STEP 5: Run the dev server and confirm:
- /pricing page loads with 3 cards
- Monthly/Yearly toggle works and prices animate
- Hover on cards shows 3D tilt effect
- "POPULAR" badge bounces on the Pro card
- No TypeScript errors
```

---

### After Running The Prompt — Verify

- [ ] `/components/ui/pricing-container.tsx` file exists
- [ ] `/app/pricing/page.tsx` shows 3 AegisTrace pricing tiers
- [ ] Monthly/Yearly toggle switches prices with animation
- [ ] Prices count up/down when toggling
- [ ] Cards tilt in 3D on hover
- [ ] Pro card has animated "POPULAR" badge
- [ ] Pricing section visible on homepage
- [ ] No TypeScript errors

---

---

## COMPONENT 3 — Footer

### What This Does
Adds a full-featured footer with a newsletter signup, quick links, contact info, social media buttons with tooltips, and a dark/light mode toggle switch.

### Where It Goes
`website/app/layout.tsx` — added once, shows on every page automatically.

---

### Prompt — Paste This Into Your AI

```
I am building a Next.js 14 website with TypeScript, Tailwind CSS, and shadcn/ui.
The project uses the App Router. Components live in /components/ui.
The @/lib/utils file already exists with the cn() helper.
All Radix UI packages and lucide-react are already installed.

Do the following steps exactly:

STEP 1: Create these shadcn component files if they do not already exist.

Create /components/ui/input.tsx:
import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"
export { Input }


Create /components/ui/label.tsx:
"use client"
import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70")

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn(labelVariants(), className)} {...props} />
))
Label.displayName = LabelPrimitive.Root.displayName
export { Label }


Create /components/ui/switch.tsx:
"use client"
import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"
import { cn } from "@/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0",
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName
export { Switch }


Create /components/ui/textarea.tsx:
import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"
export { Textarea }


Create /components/ui/tooltip.tsx:
"use client"
import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import { cn } from "@/lib/utils"

const TooltipProvider = TooltipPrimitive.Provider
const Tooltip = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }


STEP 2: Create the file /components/ui/footer-section.tsx with this exact code:

"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Facebook, Instagram, Linkedin, Moon, Send, Sun, Twitter } from "lucide-react"

function Footerdemo() {
  const [isDarkMode, setIsDarkMode] = React.useState(true)
  const [isChatOpen, setIsChatOpen] = React.useState(false)

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode])

  return (
    <footer className="relative border-t bg-background text-foreground transition-colors duration-300">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Stay Connected</h2>
            <p className="mb-6 text-muted-foreground">
              Join our newsletter for the latest updates and exclusive offers.
            </p>
            <form className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <nav className="space-y-2 text-sm">
              <a href="/" className="block transition-colors hover:text-primary">Home</a>
              <a href="/#features" className="block transition-colors hover:text-primary">Features</a>
              <a href="/pricing" className="block transition-colors hover:text-primary">Pricing</a>
              <a href="/docs" className="block transition-colors hover:text-primary">Docs</a>
              <a href="/waitlist" className="block transition-colors hover:text-primary">Join Waitlist</a>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <address className="space-y-2 text-sm not-italic">
              <p>AegisTrace</p>
              <p>Built for AI Engineers</p>
              <p>hello@aegistrace.dev</p>
              <p>
                <a 
                  href="https://github.com/yourusername/aegistrace" 
                  className="transition-colors hover:text-primary"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  GitHub: /aegistrace
                </a>
              </p>
            </address>
          </div>
          <div className="relative">
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="mb-6 flex space-x-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Twitter className="h-4 w-4" />
                      <span className="sr-only">Twitter</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Follow us on Twitter</p></TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Linkedin className="h-4 w-4" />
                      <span className="sr-only">LinkedIn</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Connect on LinkedIn</p></TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Instagram className="h-4 w-4" />
                      <span className="sr-only">Instagram</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Follow on Instagram</p></TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Facebook className="h-4 w-4" />
                      <span className="sr-only">Facebook</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent><p>Follow on Facebook</p></TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4" />
              <Switch
                id="dark-mode"
                checked={isDarkMode}
                onCheckedChange={setIsDarkMode}
              />
              <Moon className="h-4 w-4" />
              <Label htmlFor="dark-mode" className="sr-only">
                Toggle dark mode
              </Label>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 AegisTrace. All rights reserved.
          </p>
          <nav className="flex gap-4 text-sm">
            <a href="/privacy" className="transition-colors hover:text-primary">Privacy Policy</a>
            <a href="/terms" className="transition-colors hover:text-primary">Terms of Service</a>
            <a href="https://github.com/yourusername/aegistrace" className="transition-colors hover:text-primary" target="_blank" rel="noopener noreferrer">GitHub</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export { Footerdemo }


STEP 3: Open website/app/layout.tsx and do the following:
- Add this import near the top of the file (after existing imports):
  import { Footerdemo } from "@/components/ui/footer-section"
- Find the closing </body> tag
- Just before </body>, add:
  <Footerdemo />
- This makes the footer appear on every page of the website automatically
- Do not remove or move the existing <Navbar /> or other layout elements

STEP 4: Verify dark mode works globally:
- The footer's dark mode toggle uses document.documentElement.classList
- Make sure the globals.css or tailwind.config.js has darkMode: "class" configured
- If not, add darkMode: "class" to tailwind.config.js

STEP 5: Run the dev server and confirm:
- Footer appears at the bottom of every page
- Newsletter email input works (connects to /api/waitlist if wired)
- Social media buttons show tooltips on hover
- Dark/light mode toggle switches the entire page theme
- Footer is responsive (stacks to 1 column on mobile)
- No TypeScript errors
```

---

### After Running The Prompt — Verify

- [ ] `/components/ui/footer-section.tsx` file exists
- [ ] `/components/ui/input.tsx` file exists
- [ ] `/components/ui/label.tsx` file exists
- [ ] `/components/ui/switch.tsx` file exists
- [ ] `/components/ui/textarea.tsx` file exists
- [ ] `/components/ui/tooltip.tsx` file exists
- [ ] Footer renders on homepage, pricing page, and docs page
- [ ] Dark mode toggle switches full page theme
- [ ] Social icons show tooltips on hover
- [ ] Newsletter input accepts email
- [ ] Footer is mobile responsive
- [ ] No TypeScript errors

---

---

## Final Check — All 3 Components Together

After running all 3 prompts, open `http://localhost:3000` and verify:

```
✅ Homepage loads with animated background (floating SVG lines)
✅ Title "Know What Your Agent Did" animates letter by letter
✅ CTA button has hover animation
✅ Pricing section is visible on homepage with 3 cards
✅ Monthly/Yearly toggle works with animated price counter
✅ Pro card shows bouncing "POPULAR" badge
✅ Footer is at the bottom of every page
✅ Dark mode toggle in footer changes the whole site
✅ Social icons show tooltips
✅ /pricing page shows full pricing with all AegisTrace tiers
✅ No TypeScript errors in terminal
✅ No console errors in browser
```

---

## Files Created By All 3 Prompts

```
website/
├── components/
│   └── ui/
│       ├── background-paths.tsx    ← Component 1
│       ├── pricing-container.tsx   ← Component 2
│       ├── footer-section.tsx      ← Component 3
│       ├── button.tsx              ← Shared dependency
│       ├── input.tsx               ← Footer dependency
│       ├── label.tsx               ← Footer dependency
│       ├── switch.tsx              ← Footer dependency
│       ├── textarea.tsx            ← Footer dependency
│       └── tooltip.tsx             ← Footer dependency
├── app/
│   ├── page.tsx                    ← Updated (hero + pricing section)
│   ├── layout.tsx                  ← Updated (footer added)
│   └── pricing/
│       └── page.tsx                ← Created (full pricing page)
```

---

*Use each prompt block individually. Run one at a time, verify it works, then move to the next.*