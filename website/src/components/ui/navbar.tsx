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
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Docs', href: '/docs' },
    { label: 'Contact Us', href: '/contact' },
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
                <div className="hidden items-center gap-6 md:flex">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={cn(
                                'text-[13.5px] font-medium transition-colors duration-150 px-1 py-1',
                                pathname === link.href
                                    ? 'text-violet-400'
                                    : 'text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))]'
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="w-px h-5 bg-[rgb(var(--aegis-bg-border))] mx-2" />
                    <a
                        href="/login"
                        className="inline-flex items-center justify-center h-8 px-4 py-1.5 rounded-md text-[13.5px] font-medium border border-[rgb(var(--aegis-bg-border))] text-[rgb(var(--aegis-text-muted))] hover:text-[rgb(var(--aegis-text-primary))] hover:border-violet-500/40 transition-all duration-200"
                    >
                        Log In
                    </a>
                    <a
                        href="/waitlist"
                        className="inline-flex items-center justify-center h-8 px-4 py-1.5 rounded-md text-[13.5px] font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-sm shadow-violet-600/20 transition-all duration-200 hover:-translate-y-px"
                    >
                        Sign Up
                    </a>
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
                <div className="flex flex-col gap-3 pb-6">
                    <a
                        href="/login"
                        className="flex items-center justify-center w-full h-10 rounded-lg text-[14px] font-medium border border-[rgb(var(--aegis-bg-border))] text-[rgb(var(--aegis-text-muted))] hover:border-violet-500/40 transition-all"
                    >
                        Log In
                    </a>
                    <a
                        href="/waitlist"
                        className="flex items-center justify-center w-full h-10 rounded-lg text-[14px] font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-all"
                    >
                        Sign Up
                    </a>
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
