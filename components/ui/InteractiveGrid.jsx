"use client";

import { useRef, useEffect } from "react";

export function InteractiveGrid() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        let animationFrameId;
        let mouseX = -1000;
        let mouseY = -1000;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", handleMouseMove);
        resize();

        const gridSize = 40;
        const points = [];

        // Initialize grid points
        const initPoints = () => {
            points.length = 0;
            for (let x = 0; x <= window.innerWidth + gridSize; x += gridSize) {
                for (let y = 0; y <= window.innerHeight + gridSize; y += gridSize) {
                    points.push({
                        x,
                        y,
                        originX: x,
                        originY: y,
                        vx: 0,
                        vy: 0,
                    });
                }
            }
        };
        initPoints();
        window.addEventListener("resize", initPoints);

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = "rgba(40, 40, 40, 1)";
            ctx.lineWidth = 1;

            // Update points based on mouse
            for (let i = 0; i < points.length; i++) {
                const p = points[i];
                const dx = mouseX - p.x;
                const dy = mouseY - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const maxDist = 200;

                if (dist < maxDist) {
                    const force = (maxDist - dist) / maxDist;
                    const angle = Math.atan2(dy, dx);
                    const push = force * 4; // Push strength

                    p.vx -= Math.cos(angle) * push;
                    p.vy -= Math.sin(angle) * push;
                }

                // Return to origin (spring)
                const ox = p.originX - p.x;
                const oy = p.originY - p.y;
                p.vx += ox * 0.05;
                p.vy += oy * 0.05;

                // Friction
                p.vx *= 0.9;
                p.vy *= 0.9;

                p.x += p.vx;
                p.y += p.vy;

                // Draw point (optional)
                // ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
                // ctx.fillRect(p.x, p.y, 1, 1);
            }

            // Draw lines
            ctx.beginPath();
            for (let i = 0; i < points.length; i++) {
                const p = points[i];

                // Find right neighbor
                // Simple approximation for grid structure in 1D array
                // (This basic loop connects arbitrary points, for a perfect grid we need 2D loop logic)
            }

            // Simpler: Just draw dots glowing near mouse
            for (let i = 0; i < points.length; i++) {
                const p = points[i];
                const dx = mouseX - p.x;
                const dy = mouseY - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 300) {
                    const alpha = 1 - dist / 300;
                    ctx.fillStyle = `rgba(217, 70, 239, ${alpha * 0.5})`; // Fuchsia glow
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillStyle = "rgba(50, 50, 50, 0.3)";
                    ctx.fillRect(p.x, p.y, 1, 1);
                }
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", initPoints);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
        />
    );
}
