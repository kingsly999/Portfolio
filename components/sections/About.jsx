"use client";

import { motion } from "framer-motion";
import { Code, Smartphone, Zap, Database } from "lucide-react";
import { BackgroundGradient } from "@/components/ui/Backgrounds";
import { cn } from "@/lib/utils";

const items = [
    {
        title: "Clean Code",
        description: "Architecting scalable and maintainable solutions.",
        icon: <Code className="w-6 h-6" />,
        className: "md:col-span-2",
    },
    {
        title: "Mobile First",
        description: "Responsive across every device.",
        icon: <Smartphone className="w-6 h-6" />,
        className: "md:col-span-1",
    },
    {
        title: "Modern Stack",
        description: "Expertise in Next.js, React, and latest tech.",
        icon: <Database className="w-6 h-6" />,
        className: "md:col-span-1",
    },
    {
        title: "Performance",
        description: "Optimized for speed/Interactivity.",
        icon: <Zap className="w-6 h-6" />,
        className: "md:col-span-2",
    },
];

export default function About() {
    return (
        <section id="about" className="py-32 relative overflow-hidden bg-black">
            <BackgroundGradient className="absolute inset-0 pointer-events-none opacity-30" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <span className="text-fuchsia-500 font-bold tracking-widest uppercase text-sm">Who Am I</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-4 text-white">
                        About <span className="text-cyan-400">Me</span>
                    </h2>
                    <p className="text-neutral-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        I am a passionate developer who bridges the gap between vision and reality.
                        My mission is to build software that not only works perfectly but feels amazing to use.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ scale: 1.02, y: -5 }}
                            className={cn(
                                "group p-6 rounded-3xl bg-neutral-900/50 border border-white/10 hover:border-fuchsia-500/50 hover:shadow-[0_0_30px_-5px_rgba(217,70,239,0.3)] transition-all cursor-default flex flex-col justify-between h-48 backdrop-blur-sm",
                                item.className
                            )}
                        >
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-600/20 to-purple-600/20 flex items-center justify-center text-fuchsia-400 group-hover:text-white transition-colors mb-4 border border-white/5 group-hover:border-fuchsia-500/30">
                                {item.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-fuchsia-200 transition-colors">{item.title}</h3>
                                <p className="text-neutral-400 text-sm">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
