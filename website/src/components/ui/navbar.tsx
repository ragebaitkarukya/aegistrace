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
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Docs', href: '/docs' },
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
