"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useMotionValueEvent, useSpring, useTransform, type MotionValue } from "framer-motion";

/** Same proportions as the WebGL ring: a circle of radius 4.25 seen from 5.6 in front. */
const RADIUS = 4.25;
const EYE = 5.6;
const unit = (n: number) => `calc(var(--u) * ${n})`;

function Panel({ src, i, n, spin, onPick }: { src: string; i: number; n: number; spin: MotionValue<number>; onPick: (x: number) => void }) {
  // Panels dim as they turn away, and the far side of the ring is not drawn at all.
  const away = useTransform(spin, (s) => {
    const d = Math.abs((((i - s) % n) + n) % n);
    return Math.min(d, n - d);
  });
  const opacity = useTransform(away, [0, 0.35, 1, 2, 2.4], [1, 0.85, 0.4, 0.14, 0]);
  const visibility = useTransform(away, (a) => (a > 2.4 ? "hidden" : "visible"));
  return (
    <motion.div
      onClick={(e) => onPick(e.clientX)}
      style={{ opacity, visibility, width: unit(3.05), marginLeft: unit(-1.525), marginTop: unit(-0.95), transform: `rotateY(${(i * 360) / n}deg) translateZ(${unit(RADIUS)})` }}
      className="absolute left-1/2 top-1/2 aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-surface-2"
    >
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 525px, (min-width: 640px) 400px, 310px" draggable={false} className="object-cover object-top" />
    </motion.div>
  );
}

/** The project ring for phones, tablets and slower computers, turned by CSS transforms so it needs no 3D engine. */
export function PocketRing({ covers, index, drag, onPick, still }: { covers: string[]; index: number; drag: MotionValue<number>; onPick: (panel: number) => void; still: boolean }) {
  const n = covers.length;
  const spin = useSpring(index, still ? { duration: 0 } : { stiffness: 70, damping: 17 });
  const transform = useTransform(spin, (s) => `translateZ(${unit(-RADIUS)}) rotateX(-4deg) rotateY(${(-s * 360) / n}deg)`);
  const downAt = useRef(0);
  useEffect(() => spin.set(index + drag.get()), [index, drag, spin]);
  useMotionValueEvent(drag, "change", (d) => spin.set(index + d));
  return (
    <div
      onPointerDown={(e) => (downAt.current = e.clientX)}
      className="absolute inset-0 hidden overflow-hidden [--u:min(25vw,99px)] pocket:block sm:[--u:128px] lite-wide:[--u:172px]"
      style={{ perspective: unit(EYE) }}
    >
      <motion.div style={{ transform, transformStyle: "preserve-3d" }} className="absolute inset-0">
        {covers.map((src, i) => (
          <Panel key={src} src={src} i={i} n={n} spin={spin} onPick={(x) => Math.abs(x - downAt.current) < 8 && onPick(i)} />
        ))}
      </motion.div>
    </div>
  );
}
