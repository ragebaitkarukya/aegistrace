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
