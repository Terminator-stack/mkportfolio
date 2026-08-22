"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import type { ReactNode, MouseEvent } from "react";

export function TiltCard({
  children,
  className = "",
  spotlightColor = "color-mix(in srgb, var(--accent-glow) 16%, transparent)",
  tiltStrength = 8,
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltStrength?: number;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseXPx = useMotionValue(0);
  const mouseYPx = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 30, mass: 0.6 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const background = useMotionTemplate`radial-gradient(220px circle at ${mouseXPx}px ${mouseYPx}px, ${spotlightColor}, transparent 80%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseXPx.set(px);
    mouseYPx.set(py);
    rotateY.set((px / rect.width - 0.5) * tiltStrength * 2);
    rotateX.set(-(py / rect.height - 0.5) * tiltStrength * 2);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group h-full"
      style={{ perspective: 900 }}
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
        }}
        className={`card-hover-glow relative h-full shadow-[0_20px_45px_-25px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.04] transition-shadow duration-500 ${className}`}
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />
      </motion.div>
    </div>
  );
}
