import React from 'react';
import { ShootingStars } from '@/components/ui/shooting-stars';
import { BackgroundGrid } from '@/components/ui/text-styles';
import { RippleButton } from '@/components/ui/multi-type-ripple-buttons';
import Link from 'next/link';
import { FeatureCard } from '@/components/ui/aegis-feature-card';

export default function Home() {
    return (
        <div className="relative min-h-[calc(100vh-80px)] w-full overflow-hidden bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 flex flex-col pt-12 md:pt-24 pb-20">
            {/* Animated Background Grids and Stars */}
            <BackgroundGrid />
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,rgba(0,0,0,0)_80%)] border-none" />
            </div>
            <ShootingStars starColor="#00E5FF" trailColor="#007BFF" minSpeed={15} maxSpeed={35} minDelay={1000} maxDelay={3000} />
            <ShootingStars starColor="#9333EA" trailColor="#F9A8D4" minSpeed={10} maxSpeed={25} minDelay={2000} maxDelay={4000} />

            {/* Floating Dots Ambient */}
            <div className="floating-dot" style={{ top: '25%', left: '15%', animationDelay: '0.5s' }} />
            <div className="floating-dot" style={{ top: '60%', left: '85%', animationDelay: '1s' }} />
            <div className="floating-dot" style={{ top: '40%', left: '10%', animationDelay: '1.5s' }} />
            <div className="floating-dot" style={{ top: '75%', left: '90%', animationDelay: '2s' }} />

            <section className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col items-center justify-center flex-1 py-12 md:py-20 text-center">
                <p className="aegis-mono-label mb-6 mt-16">
                    <span className="word-animate" data-delay="0">Local.</span>
                    <span className="word-animate" data-delay="200">Private.</span>
                    <span className="word-animate" data-delay="400">Complete.</span>
                </p>

                <h1 className="text-5xl sm:text-7xl md:text-8xl font-extralight leading-tight tracking-tight text-slate-50 text-decoration-aegis aegis-heading-primary mb-8 max-w-4xl">
                    <span className="word-animate" data-delay="700">Know</span>
                    <span className="word-animate" data-delay="850">What</span>
                    <span className="word-animate" data-delay="1000">Your</span>
                    <span className="word-animate" data-delay="1150">Agent</span>
                    <span className="word-animate" data-delay="1300">Did.</span>
                </h1>

                <p className="text-xl sm:text-2xl font-thin aegis-heading-secondary max-w-2xl mb-12">
                    <span className="word-animate" data-delay="1600">The</span>
                    <span className="word-animate" data-delay="1750">open-source,</span>
                    <span className="word-animate" data-delay="1900">local-first</span>
                    <span className="word-animate" data-delay="2050">observability</span>
                    <span className="word-animate" data-delay="2200">platform</span>
                    <span className="word-animate" data-delay="2350">for</span>
                    <span className="word-animate" data-delay="2500">AI</span>
                    <span className="word-animate" data-delay="2650">agents.</span>
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 opacity-0" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '3s' }}>
                    <Link href="/sign-up">
                        <RippleButton variant="default" className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 text-lg rounded-full font-medium shadow-[0_0_30px_rgba(34,211,238,0.3)] border border-cyan-400">
                            Get Started Free
                        </RippleButton>
                    </Link>
                    <Link href="/pricing">
                        <RippleButton variant="ghost" className="border border-white/20 text-white px-8 py-4 text-lg rounded-full backdrop-blur-sm bg-white/5 hover:bg-white/10 transition">
                            View Pricing
                        </RippleButton>
                    </Link>
                </div>

                {/* Three dots decoration */}
                <div className="flex justify-center space-x-4 opacity-0 mt-16" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '4.2s' }}>
                    <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40" />
                    <div className="w-1 h-1 bg-slate-300 rounded-full opacity-60" />
                    <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40" />
                </div>
            </section>

            <section className="relative z-10 w-full max-w-6xl mx-auto px-6 py-20 mt-12 bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
                <div className="text-center mb-16">
                    <p className="aegis-mono-label mb-4">
                        <span className="word-animate" data-delay="0">Why</span>
                        <span className="word-animate" data-delay="150">Choose</span>
                        <span className="word-animate" data-delay="300">Us</span>
                    </p>
                    <h2 className="text-3xl md:text-5xl font-extralight tracking-tight text-white mb-6">
                        <span className="word-animate" data-delay="600">Built</span>
                        <span className="word-animate" data-delay="750">for</span>
                        <span className="word-animate" data-delay="900">Privacy</span>
                        <span className="word-animate" data-delay="1050">and</span>
                        <span className="word-animate" data-delay="1200">Scale</span>
                    </h2>
                    <div className="aegis-divider my-8 w-16 mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="opacity-0" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '1.5s' }}>
                        <FeatureCard
                            title="Zero Cloud Dependencies"
                            description="Everything runs on your infrastructure. No external calls, no data leaving your environment."
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>}
                        />
                    </div>
                    <div className="opacity-0" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '1.7s' }}>
                        <FeatureCard
                            title="Full Tracing"
                            description="See exactly what your agent executed, including API calls, prompts, and tool uses."
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>}
                        />
                    </div>
                    <div className="opacity-0" style={{ animation: 'word-appear 1s ease-out forwards', animationDelay: '1.9s' }}>
                        <FeatureCard
                            title="Open Source"
                            description="Built on standard open-source tools. Audit the code, run it anywhere, trust the execution."
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
