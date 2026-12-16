"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRef, useState, type ReactNode, type MouseEvent } from "react";

// A real Link, so pages open in place instead of reloading the whole site.
const MotionLink = motion.create(Link);

export function MagneticButton({
  children,
  className,
  href = "#",
  onClick,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    // Taps also send a mouse move; only a real pointer should pull the button.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * strength, y: y * strength });
  }

  function reset() {
    setPos({ x: 0, y: 0 });
  }

  return (
    <MotionLink
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.15 }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </MotionLink>
  );
}
