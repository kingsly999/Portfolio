"use client";

import { motion } from "framer-motion";
import { Mail, Send, Github, Linkedin, Phone } from "lucide-react";

const socialLinks = [
    { icon: Github, href: "https://github.com/kingsly999" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/kishore-p-103387229" },
    { icon: Phone, href: "https://wa.me/9080932430" },
];

export default function Contact() {
    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-black">
            {/* Deep Atmosphere */}
            <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-black to-black opacity-80" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-900/20 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
                            Let's create something <span className="text-purple-500">exceptional.</span>
                        </h2>
                        <p className="text-neutral-400 text-lg mb-12 leading-relaxed max-w-lg">
                            I'm currently available for freelance work and open to full-time opportunities.
                            If you have a project that needs some creative touch, I'd love to hear about it.
                        </p>

                        <div className="space-y-6">
                            <a href="mailto:kishorekingsly@gmail.com" className="flex items-center gap-4 group">
                                <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all">
                                    <Mail className="w-6 h-6 text-neutral-300 group-hover:text-purple-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-500 font-medium">Email Me</p>
                                    <p className="text-lg text-white font-medium">kishorekingsly@gmail.com</p>
                                </div>
                            </a>

                            <div className="flex gap-4 mt-8">
                                {socialLinks.map(({ icon: Icon, href }, i) => (
                                    <a key={i} href={href} target="_blank" rel="noreferrer" className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-all">
                                        <Icon className="w-5 h-5" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-4 bg-neutral-900/30 p-8 md:p-10 rounded-3xl border border-white/5 backdrop-blur-sm"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Name</label>
                                <input
                                    type="text"
                                    placeholder="Kishore"
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-950/50 border border-neutral-800 text-white placeholder:text-neutral-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Email</label>
                                <input
                                    type="email"
                                    placeholder="kishore@example.com"
                                    className="w-full px-4 py-3 rounded-xl bg-neutral-950/50 border border-neutral-800 text-white placeholder:text-neutral-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Message</label>
                            <textarea
                                rows={4}
                                placeholder="Tell me about your project..."
                                className="w-full px-4 py-3 rounded-xl bg-neutral-950/50 border border-neutral-800 text-white placeholder:text-neutral-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-white text-black rounded-xl font-bold hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 mt-2"
                        >
                            Send Message
                            <Send className="w-4 h-4" />
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
