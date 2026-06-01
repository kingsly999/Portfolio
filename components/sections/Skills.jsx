"use client";

import { motion } from "framer-motion";

const skills = [
    "HTML", "CSS", "JavaScript", "React js", "Next.js", "Tailwind CSS", "Bootstrap",
    "MySQL", "PostgreSQL", "Ag-Grid"
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-black relative overflow-hidden">
            {/* Decorative Blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-indigo-900/30 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-16 text-white"
                >
                    Tech <span className="text-cyan-400">Stack</span>
                </motion.h2>

                <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            whileHover={{
                                scale: 1.1,
                                rotate: Math.random() * 6 - 3,
                                boxShadow: "0 0 20px rgba(34, 211, 238, 0.4)"
                            }}
                            className="px-6 py-3 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-300 font-bold hover:text-cyan-50 hover:bg-cyan-900/30 hover:border-cyan-500/50 transition-all cursor-default backdrop-blur-sm"
                        >
                            {skill}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
