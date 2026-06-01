"use client";

import { cn } from "@/lib/utils";

export function BackgroundGradient({ className, children }) {
    return (
        <div className={cn("relative overflow-hidden bg-background", className)}>
            <div className="absolute inset-0 z-0 opacity-30">
                <div className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full bg-purple-900/40 blur-[120px] animate-pulse" />
                <div className="absolute top-[20%] right-[10%] w-[50%] h-[60%] rounded-full bg-indigo-900/40 blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-violet-900/40 blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
            </div>
            <div className="absolute inset-0 z-0 bg-grid-white/[0.02]" />
            <div className="relative z-10">{children}</div>
        </div>
    );
}

export function FloatingParticles() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Abstract placeholders for particles - in a real app would use canvas or many divs */}
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-500 rounded-full opacity-50 animate-bounce" style={{ animationDuration: "3s" }} />
            <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-indigo-500 rounded-full opacity-50 animate-bounce" style={{ animationDuration: "5s" }} />
            <div className="absolute bottom-1/4 left-1/2 w-3 h-3 bg-violet-500 rounded-full opacity-30 animate-bounce" style={{ animationDuration: "7s" }} />
        </div>
    );
}
