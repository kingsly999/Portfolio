"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Spotlight } from "@/components/ui/Spotlight";
import { InteractiveGrid } from "@/components/ui/InteractiveGrid";
import { FloatingShapes } from "@/components/ui/FloatingShapes";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-background antialiased selection:bg-fuchsia-500/30">
            <InteractiveGrid />
            <FloatingShapes />

            <Spotlight
                className="-top-40 left-0 md:left-60 md:-top-20"
                fill="#d946ef"
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
                {/* Left Column: Text */}
                <div className="flex-1 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-white/90 mb-8 backdrop-blur-md hover:bg-white/10 transition-colors cursor-pointer group mx-auto lg:mx-0"
                    >
                        <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse-glow shadow-[0_0_15px_#d946ef]" />
                        <span className="group-hover:text-fuchsia-200 transition-colors">Available for Projects</span>
                    </motion.div>

                    <div className="mb-8 relative pixel-antialiased">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-5xl md:text-6xl lg:text-8xl font-bold tracking-tight text-white drop-shadow-2xl mb-4"
                        >
                            Frontend
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-500 animate-pulse"> Developer</span>
                        </motion.h1>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto lg:mx-0 mb-12 leading-relaxed space-y-2"
                    >
                        <p>
                            <span className="text-fuchsia-400 font-bold">Role:</span> Transforming ideas into interactive, accessible, and performant digital experiences.
                        </p>
                        <p>
                            <span className="text-cyan-400 font-bold">Passion:</span> Building pixel-perfect UIs that merge creativity with cutting-edge engineering.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6"
                    >
                        <Link
                            href="#projects"
                            className="group relative inline-flex h-14 overflow-hidden rounded-full p-[2px] focus:outline-none focus:ring-2 focus:ring-fuchsia-400 focus:ring-offset-2 focus:ring-offset-slate-950"
                        >
                            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#d946ef_50%,#E2CBFF_100%)]" />
                            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-neutral-950 px-8 py-1 text-base font-medium text-white backdrop-blur-3xl transition-colors hover:bg-neutral-900 gap-2">
                                Explore Work
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-fuchsia-400" />
                            </span>
                        </Link>
                        <a
                            href="/Kishore-Resume.pdf"
                            download
                            className="px-8 py-4 rounded-full text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 transition-all flex items-center gap-2 text-sm font-medium"
                        >
                            Download CV
                            <Download className="w-4 h-4" />
                        </a>
                    </motion.div>
                </div>

                {/* Right Column: Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 relative flex justify-center lg:justify-end"
                >
                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        {/* Morphing Blob Background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-full blur-2xl opacity-50 animate-pulse-glow" />

                        {/* Image Container */}
                        <div className="relative w-full h-full rounded-full border-2 border-white/10 bg-neutral-900 overflow-hidden flex items-center justify-center group hover:border-fuchsia-500/50 transition-colors shadow-2xl">
                            {/* Placeholder until user adds image */}
                            <Image
                                src="/profile1.jfif"
                                alt="Profile photo"
                                fill
                                className="object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                            />

                        </div>

                        {/* Floating Badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-4 -right-4 px-4 py-2 bg-neutral-900/90 backdrop-blur-md rounded-xl border border-white/10 shadow-xl"
                        >
                            <span className="text-2xl">👨‍💻</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-4 -left-4 px-4 py-2 bg-neutral-900/90 backdrop-blur-md rounded-xl border border-white/10 shadow-xl"
                        >
                            <span className="text-sm font-bold text-cyan-400">3+ Years Exp</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
