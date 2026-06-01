"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";

const projects = [
    {
        title: "GKCloud Website",
        description: "Marketing site for GKCloud built with Next.js and Express backend, designed for fast performance and brand impact.",
        tags: ["Next.js", "Express", "Responsive"],
        links: { demo: "https://gkcloud.ai", code: null },
        gradient: "from-fuchsia-600 to-purple-600",
    },
    {
        title: "Metacognitive",
        description: "Corporate website for Metacognitive built using Next.js and Express, with clean UX and modern layout.",
        tags: ["Next.js", "Express", "Marketing"],
        links: { demo: "https://metacognitive.co.in", code: null },
        gradient: "from-cyan-500 to-blue-600",
    },
    {
        title: "CSKIOT Project",
        description: "IoT platform dashboard for CSKIOT built with Next.js and Express, offering device management and secure login.",
        tags: ["Next.js", "Express", "IoT"],
        links: { demo: "https://project.globalknowledgetech.com/cskiot/admin/login", code: null },
        gradient: "from-emerald-500 to-teal-600",
    },
    {
        title: "Newsletter App",
        description: "Newsletter subscription experience built on Next.js and Express, with tracking and personalized email flows.",
        tags: ["Next.js", "Express", "Email"],
        links: { demo: "https://project.globalknowledgetech.com/newsletter?email=paul@gmail.com&id=AI", code: null },
        gradient: "from-sky-500 to-indigo-600",
    },
    {
        title: "CSK Admin Portal",
        description: "PHP-based admin portal for CSK, providing secure login and legacy application support.",
        tags: ["PHP", "Admin", "Legacy"],
        links: { demo: "https://csk.gdcafe.in/nlook/admin/login.php", code: null },
        gradient: "from-orange-500 to-amber-600",
    },
];

function Card({ project, index }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        x.set(clientX - left);
        y.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative group block p-[2px] rounded-3xl overflow-hidden bg-neutral-900/50 backdrop-blur-sm"
            onMouseMove={onMouseMove}
        >
            {/* Neon Gradient Border Follower */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useTransform(
                        [mouseX, mouseY],
                        ([newX, newY]) =>
                            `radial-gradient(600px circle at ${newX}px ${newY}px, ${project.gradient.includes('cyan') ? 'rgba(34, 211, 238, 0.4)' : 'rgba(217, 70, 239, 0.4)'}, transparent 40%)`
                    ),
                }}
            />

            <div className="relative flex flex-col h-full bg-neutral-950 rounded-[22px] p-8 overflow-hidden h-full border border-white/10 group-hover:border-transparent transition-colors">

                {/* Abstract Background Splash */}
                <div className={cn("absolute -right-20 -top-20 w-60 h-60 rounded-full blur-[100px] opacity-20 bg-gradient-to-br transition-opacity group-hover:opacity-50", project.gradient)} />

                <div className="relative z-10 flex flex-col h-full">
                    <h3 className="text-2xl font-bold mb-3 text-white">
                        {project.title}
                    </h3>

                    <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-grow">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                        {project.tags.map((tag) => (
                            <span key={tag} className="text-xs font-bold px-2.5 py-1 rounded-md bg-neutral-900 text-neutral-300 border border-neutral-800 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 mt-auto">
                        <Link href={project.links.demo} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-bold text-white transition-colors flex items-center gap-2">
                            <ExternalLink className="w-4 h-4 text-cyan-400" /> Live Demo
                        </Link>
                        {project.links.code ? (
                            <Link href={project.links.code} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-transparent hover:bg-white/5 text-sm font-bold text-neutral-400 hover:text-white transition-colors flex items-center gap-2">
                                <Github className="w-4 h-4" /> Code
                            </Link>
                        ) : null}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function Projects() {
    return (
        <section id="projects" className="py-16 relative bg-black/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white">
                        Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-500">Works</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <Card key={project.title} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
