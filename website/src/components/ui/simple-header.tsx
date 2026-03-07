"use client";

import React from 'react';
import { Shield } from 'lucide-react';
import { Sheet, SheetContent, SheetFooter } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggle } from '@/components/ui/menu-toggle';
import Link from 'next/link';

export function SimpleHeader() {
    const [open, setOpen] = React.useState(false);

    const links = [
        {
            label: 'Home',
            href: '/',
        },
        {
            label: 'About Us',
            href: '/about',
        },
        {
            label: 'Contact Us',
            href: '/contact',
        },
        {
            label: 'Features',
            href: '/features',
        },
        {
            label: 'Pricing',
            href: '/pricing',
        },
    ];

    return (
        <header className="bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky top-4 z-50 w-[95%] max-w-6xl mx-auto border-b border-border/40 backdrop-blur-lg rounded-2xl shadow-sm mt-4">
            <nav className="mx-auto flex h-14 w-full items-center justify-between px-6">
                <Link href="/" className="flex items-center gap-2">
                    <Shield className="size-6 text-foreground" />
                    <p className="font-mono text-lg font-bold text-foreground">AegisTrace</p>
                </Link>
                <div className="hidden items-center gap-2 lg:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            className={buttonVariants({ variant: 'ghost' }) + ' text-foreground/80 hover:text-foreground'}
                            href={link.href}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="ml-4 flex items-center gap-2 border-l border-border/40 pl-4">
                        <Link href="/sign-in" className={buttonVariants({ variant: 'outline' }) + " rounded-full"}>Login</Link>
                        <Link href="/sign-up" className={buttonVariants({ variant: 'default' }) + " rounded-full bg-cyan-500 text-black hover:bg-cyan-400"}>Sign Up</Link>
                    </div>
                </div>
                <Sheet open={open} onOpenChange={setOpen}>
                    <Button size="icon" variant="outline" className="lg:hidden">
                        <MenuToggle
                            strokeWidth={2.5}
                            open={open}
                            onOpenChange={setOpen}
                            className="size-6 cursor-pointer"
                        />
                    </Button>
                    <SheetContent
                        className="bg-background/95 supports-[backdrop-filter]:bg-background/80 gap-0 backdrop-blur-lg border-l border-border/40"
                        showClose={false}
                        side="left"
                    >
                        <div className="grid gap-y-2 overflow-y-auto px-4 pt-12 pb-5">
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    className={buttonVariants({
                                        variant: 'ghost',
                                        className: 'justify-start text-foreground/80 hover:text-foreground',
                                    })}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                        <SheetFooter className="p-4 pt-4 border-t border-border/40 grid grid-cols-2 gap-2 w-full mt-auto">
                            <Link href="/sign-in" className={buttonVariants({ variant: 'outline', className: "w-full" })} onClick={() => setOpen(false)}>Login</Link>
                            <Link href="/sign-up" className={buttonVariants({ variant: 'default', className: "w-full bg-cyan-500 text-black hover:bg-cyan-400" })} onClick={() => setOpen(false)}>Sign Up</Link>
                        </SheetFooter>
                    </SheetContent>
                </Sheet>
            </nav>
        </header>
    );
}
