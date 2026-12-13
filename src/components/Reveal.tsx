"use client";

import { motion, useInView, useScroll, useSpring, useTransform, type TargetAndTransition } from "framer-motion";
import { Children, isValidElement, useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Starting poses. Every one ends flat and sharp, so the layout itself never changes. */
const POSES = {
  rise: { y: 46, rotateX: 14, scale: 0.97 },
  left: { x: -70, rotateY: 16 },
  right: { x: 70, rotateY: -16 },
  flip: { y: 60, rotateX: -38, scale: 0.94 },
  zoom: { y: 30, scale: 0.84 },
} satisfies Record<string, TargetAndTransition>;

export function Reveal({
  children,
  delay = 0,
  className,
  from = "rise",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: keyof typeof POSES;
}) {
  // The wrapper stays put: an element that starts shifted or tilted would report its own position wrongly.
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, ...POSES[from] }}
        animate={shown ? { opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1 } : undefined}
        transition={{ duration: 0.95, delay, ease }}
        style={{ transformPerspective: 1100 }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Shows its direct children one after another. Use in place of a plain grid or list wrapper. */
export function Stagger({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" }) {
  const ref = useRef<HTMLElement>(null);
  const shown = useInView(ref, { once: true, margin: "-70px" });
  return (
    <Tag ref={ref as never} data-in={shown || undefined} className={`stagger ${className}`}>
      {children}
    </Tag>
  );
}

/** Heading text that stands up word by word. Coloured spans inside keep their colour. */
export function Words({ children, delay = 0.1 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useInView(ref, { once: true, margin: "-70px" });
  const parts: { node: ReactNode; className?: string }[] = [];
  Children.forEach(children, (child) => {
    const props = isValidElement<{ children?: ReactNode; className?: string }>(child) ? child.props : undefined;
    const text = props ? props.children : child;
    if (typeof text === "string" || typeof text === "number") {
      String(text).split(/(\s+)/).forEach((word) => word && parts.push({ node: /^\s+$/.test(word) ? " " : word, className: props?.className }));
    } else if (child !== null && child !== undefined && typeof child !== "boolean") {
      parts.push({ node: child });
    }
  });
  return (
    <span ref={ref}>
      {parts.map((part, i) =>
        part.node === " " ? (
          " "
        ) : (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: "0.7em", rotateX: -70 }}
            animate={shown ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
            transition={{ duration: 0.7, delay: delay + i * 0.035, ease }}
            style={{ transformPerspective: 600, transformOrigin: "50% 100%" }}
            className={`inline-block ${part.className ?? ""}`}
          >
            {part.node}
          </motion.span>
        ),
      )}
    </span>
  );
}

/** Lets a picture drift inside its frame while the page scrolls. The frame must be `relative overflow-hidden`. */
export function Drift({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[5%]">
        {children}
      </motion.div>
    </div>
  );
}

/** Screenshot that stands up from a lean as it scrolls to the middle of the window. */
export function StandUp({ children, className = "", turn = 0 }: { children: ReactNode; className?: string; turn?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const rotateX = useTransform(p, [0, 1], [26, 0]);
  const rotateY = useTransform(p, [0, 1], [turn, 0]);
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ rotateX, rotateY, scale, transformPerspective: 1200 }}>{children}</motion.div>
    </div>
  );
}

/** A line that draws itself as its container scrolls past. `axis` is the direction it grows in. */
export function GrowLine({ className = "", axis = "y" }: { className?: string; axis?: "x" | "y" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: axis === "y" ? ["start 75%", "end 60%"] : ["start 92%", "start 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <span ref={ref} aria-hidden className={`absolute ${className}`}>
      <motion.span
        style={axis === "y" ? { scaleY: p } : { scaleX: p }}
        className={`block h-full w-full bg-accent ${axis === "y" ? "origin-top" : "origin-left"}`}
      />
    </span>
  );
}
