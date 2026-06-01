"use client";

import { motion } from "framer-motion";

export function FloatingShapes() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Circle 1 */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 10, -10, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-[15%] left-[10%] w-64 h-64 rounded-full bg-gradient-to-br from-fuchsia-600/20 to-purple-800/20 blur-3xl"
            />

            {/* Circle 2 */}
            <motion.div
                animate={{
                    y: [0, 30, 0],
                    x: [0, 20, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-[20%] right-[5%] w-96 h-96 rounded-full bg-gradient-to-tl from-cyan-500/10 to-blue-600/10 blur-3xl"
            />

            {/* Abstract Shape 1 */}
            <motion.div
                className="absolute top-1/3 right-1/4 w-32 h-32 border-2 border-fuchsia-500/20 rounded-[2rem] backdrop-blur-sm"
                animate={{
                    rotate: 360,
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Abstract Shape 2 */}
            <motion.div
                className="absolute bottom-1/3 left-1/3 w-24 h-24 border border-cyan-400/20 rotate-45"
                animate={{
                    rotate: [45, 225],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}
