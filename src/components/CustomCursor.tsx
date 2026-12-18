"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

type Variant = "default" | "hover" | "view";

// The site's first pointer, brought back: a reticle with a comet trail, and a "View" disc over projects.
// Only for a real mouse or trackpad, and not when the system asks for less motion.
const QUERIES = ["(hover: hover) and (pointer: fine)", "(prefers-reduced-motion: reduce)"];

function subscribeFinePointer(callback: () => void) {
  const mqs = QUERIES.map((q) => window.matchMedia(q));
  mqs.forEach((mq) => mq.addEventListener("change", callback));
  return () => mqs.forEach((mq) => mq.removeEventListener("change", callback));
}

function getFinePointerSnapshot() {
  return window.matchMedia(QUERIES[0]).matches && !window.matchMedia(QUERIES[1]).matches;
}

function getServerSnapshot() {
  return false;
}

const TICKS = [
  { key: "top", style: { left: "50%", top: "-33px", width: "2px", height: "7px", transform: "translateX(-50%)" } },
  { key: "bottom", style: { left: "50%", top: "26px", width: "2px", height: "7px", transform: "translateX(-50%)" } },
  { key: "left", style: { top: "50%", left: "-33px", width: "7px", height: "2px", transform: "translateY(-50%)" } },
  { key: "right", style: { top: "50%", left: "26px", width: "7px", height: "2px", transform: "translateY(-50%)" } },
];

let rippleSeq = 0;

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerSnapshot
  );
  const [variant, setVariant] = useState<Variant>("default");
  const [viewText, setViewText] = useState("View");
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<number[]>([]);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const trailX = useSpring(x, { stiffness: 220, damping: 28, mass: 0.7 });
  const trailY = useSpring(y, { stiffness: 220, damping: 28, mass: 0.7 });
  const trail2X = useSpring(x, { stiffness: 120, damping: 24, mass: 0.9 });
  const trail2Y = useSpring(y, { stiffness: 120, damping: 24, mass: 0.9 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("custom-cursor-active");

    function handleMove(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
    }

    function handleOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const viewEl = target.closest(
        "[data-cursor='view']"
      ) as HTMLElement | null;
      if (viewEl) {
        setVariant("view");
        setViewText(viewEl.dataset.cursorText || "View");
        return;
      }
      const interactive = target.closest(
        "a, button, input, textarea, [role='button']"
      );
      setVariant(interactive ? "hover" : "default");
    }

    function handleDown() {
      setPressed(true);
      rippleSeq += 1;
      const id = rippleSeq;
      setRipples((r) => [...r, id]);
      window.setTimeout(() => {
        setRipples((r) => r.filter((rid) => rid !== id));
      }, 650);
    }
    function handleUp() {
      setPressed(false);
    }

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isView = variant === "view";
  const isHover = variant === "hover";
  const ringSize = isHover ? (pressed ? 36 : 42) : pressed ? 26 : 30;
  const tickColor = isHover
    ? "color-mix(in srgb, var(--accent-glow) 90%, transparent)"
    : "rgba(255,255,255,0.75)";
  const viewSize = pressed ? 78 : 88;

  return (
    <>
      {/* comet trail */}
      <motion.div
        aria-hidden
        style={{ left: trail2X, top: trail2Y }}
        animate={{ opacity: isView ? 0 : 0.2 }}
        className="pointer-events-none fixed left-0 top-0 z-[9996] h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent blur-[1px]"
      />
      <motion.div
        aria-hidden
        style={{ left: trailX, top: trailY }}
        animate={{ opacity: isView ? 0 : 0.35 }}
        className="pointer-events-none fixed left-0 top-0 z-[9996] h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent blur-[0.5px]"
      />

      {/* crosshair reticle: circle + center dot + 4 ticks */}
      <motion.div
        aria-hidden
        style={{ left: ringX, top: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
      >
        <AnimatePresence>
          {ripples.map((id) => (
            <motion.div
              key={id}
              initial={{ opacity: 0.55, scale: 0.3 }}
              animate={{ opacity: 0, scale: 2.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{
                width: 40,
                height: 40,
                borderColor: "color-mix(in srgb, var(--accent-glow) 70%, transparent)",
              }}
            />
          ))}
        </AnimatePresence>

        <motion.div
          aria-hidden
          animate={{
            rotate: 360,
            scale: isView ? 1 : [1, 1.06, 1],
          }}
          transition={{
            rotate: { duration: 36, repeat: Infinity, ease: "linear" },
            scale: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            aria-hidden
            animate={{
              opacity: isView ? 0 : 1,
              width: ringSize,
              height: ringSize,
              borderColor: isHover
                ? "color-mix(in srgb, var(--accent-glow) 85%, transparent)"
                : "rgba(255,255,255,0.7)",
              boxShadow: isHover
                ? "0 0 18px 2px color-mix(in srgb, var(--accent-glow) 35%, transparent)"
                : "0 0 0px rgba(0,0,0,0)",
            }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
          />

          {TICKS.map((tick) => (
            <motion.div
              key={tick.key}
              aria-hidden
              animate={{
                opacity: isView ? 0 : isHover ? 1 : 0.7,
                backgroundColor: tickColor,
              }}
              transition={{ duration: 0.25 }}
              className="absolute rounded-full"
              style={tick.style}
            />
          ))}
        </motion.div>

        <motion.div
          aria-hidden
          animate={{
            opacity: isView ? 0 : 1,
            scale: pressed ? 1.8 : 1,
            backgroundColor: isHover ? "var(--accent-glow)" : "#ffffff",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        />

        {isView && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 360 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.25 },
              rotate: { duration: 6, repeat: Infinity, ease: "linear" },
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: viewSize + 18,
              height: viewSize + 18,
              border: "1px dashed color-mix(in srgb, var(--accent-glow) 50%, transparent)",
            }}
          />
        )}

        <motion.div
          aria-hidden
          animate={{
            opacity: isView ? 1 : 0,
            width: viewSize,
            height: viewSize,
            scale: pressed ? 0.92 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="accent-glow-lg absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent-light/80 bg-accent-light"
        >
          {isView && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-[11px] font-semibold uppercase tracking-wide text-[#080808]"
            >
              {viewText}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
