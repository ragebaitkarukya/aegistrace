import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SimpleHeader } from '@/components/ui/simple-header';
import { Footer } from '@/components/ui/footer-section';
import { AegisTextStyles, MouseGradient, ClickRipples, WordAnimator } from '@/components/ui/text-styles';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'AegisTrace - Local AI Agent Observability',
    description: 'Open-source local-first agent tracing and observability.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark scroll-smooth">
            <body className={`${inter.className} min-h-screen bg-background text-foreground tracking-tight selection:bg-cyan-500/30 font-sans`}>
                <AegisTextStyles />
                <WordAnimator />
                <MouseGradient />
                <ClickRipples />
                <div className="relative flex min-h-svh flex-col">
                    <SimpleHeader />
                    <main className="flex-1">{children}</main>
                    <Footer />
                </div>
            </body>
        </html>
    );
}
