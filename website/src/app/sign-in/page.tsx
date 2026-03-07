"use client";
import { SignInComponent } from "@/components/ui/sign-in";
import { Shield } from 'lucide-react';
import Link from "next/link";

const AegisLogo = () => (
    <Link href="/" className="bgBorder text-cyan-400 rounded-md p-1.5 flex items-center justify-center border border-white/20 hover:border-cyan-400/50 transition bg-black/50 backdrop-blur-md">
        <Shield className="h-5 w-5" />
    </Link>
);

export default function SignInPage() {
    return <SignInComponent logo={<AegisLogo />} brandName="AegisTrace" />;
}
