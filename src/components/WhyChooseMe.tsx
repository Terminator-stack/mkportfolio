"use client";

import Image from "next/image";
import { Check, Gauge, Layers3, Lock, MessagesSquare, MonitorSmartphone, User } from "lucide-react";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { PROJECTS } from "@/data/projects";
import { Reveal, Words } from "./Reveal";
import { TiltCard } from "./TiltCard";
import { Monogram } from "@/components/Monogram";
import { isPocket } from "./three/hooks";

const ease = [0.22, 1, 0.36, 1] as const;
const ALSO = ["Scalable Architecture", "AI Integration", "SEO Optimized", "Clean Code", "Modern Technologies", "Long-Term Support", "Business-Oriented Solutions"];
const FAN = ["aster", "instaleadflow", "stockroom"]
  .map((key) => PROJECTS.find((p) => p.cover && p.slug.startsWith(key)))
  .filter((p) => p !== undefined);

/** Feeds the pointer to every card, so the light along their edges flows from one card to the next. */
function trackPointer(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  for (const el of e.currentTarget.querySelectorAll<HTMLElement>("[data-why]")) {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const over = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--px", over ? ((x / r.width) * 2 - 1).toFixed(3) : "0");
    el.style.setProperty("--py", over ? ((y / r.height) * 2 - 1).toFixed(3) : "0");
  }
}
function releasePointer(e: PointerEvent<HTMLDivElement>) {
  for (const el of e.currentTarget.querySelectorAll<HTMLElement>("[data-why]")) {
    for (const [k, v] of [["--mx", "-400px"], ["--my", "-400px"], ["--px", "0"], ["--py", "0"]]) el.style.setProperty(k, v);
  }
}

/** Rises out of the dark, tipped back, and settles flat; then a spark of light runs once around its edge. */
function Tile({ icon: Icon, title, text, children, className = "", delay = 0 }: { icon: typeof Gauge; title: string; text: string; children: ReactNode; className?: string; delay?: number }) {
  // The wrapper stays put and is what gets measured; only the inside moves.
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, margin: "-90px" });
  const still = useReducedMotion();
  const part = (wait: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: shown ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.7, delay: still ? 0 : delay + wait, ease },
  });
  return (
    <div ref={ref} data-why data-in={shown || undefined} className={`h-full ${className}`} style={{ "--in": `${delay + 0.7}s` } as CSSProperties}>
      <motion.div
        initial={{ opacity: 0, y: 70, rotateX: 16, scale: 0.94 }}
        animate={shown ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : undefined}
        transition={{ duration: still ? 0 : 1.15, delay: still ? 0 : delay, ease }}
        style={{ transformPerspective: 1200, transformOrigin: "50% 100%" }}
        className="h-full"
      >
        <TiltCard tiltStrength={4} spotlightColor="rgba(255,255,255,0.05)" className="why-card flex h-full flex-col overflow-hidden rounded-3xl">
          <div aria-hidden className="why-dots absolute inset-x-0 top-0 h-72" />
          <div className="relative h-64 overflow-hidden">{children}</div>
          <div className="relative border-t border-white/[0.06] p-7 pt-6">
            <motion.h3 {...part(0.35)} className="flex items-center gap-3 text-xl font-bold tracking-tight text-white">
              <span className="why-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.1] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                <Icon aria-hidden className="h-[18px] w-[18px] text-accent-light" />
              </span>
              {title}
            </motion.h3>
            <motion.p {...part(0.45)} className="mt-3 text-sm leading-relaxed text-muted">
              {text}
            </motion.p>
          </div>
          <div aria-hidden className="why-edge" />
          <div aria-hidden className="why-comet" />
        </TiltCard>
      </motion.div>
    </div>
  );
}

/** Window buttons and an address line, so a screenshot reads as a real browser. */
function BrowserBar({ label }: { label: string }) {
  return (
    <div className="flex h-5 shrink-0 items-center gap-1 border-b border-white/10 bg-[#1b1b1b] px-2">
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
        <span key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
      ))}
      <span className="mx-auto max-w-[70%] truncate rounded bg-white/[0.07] px-3 text-[8px] leading-3 text-white/55">{label}</span>
    </div>
  );
}

/** Where a screen rests: in front, or behind to the right or left. */
const seat = (place: number) => ({
  x: `${-50 + place * 48}%`,
  y: place ? 22 : 0,
  z: place ? -120 : 0,
  rotateY: place * -24,
  rotateZ: place * 3,
  scale: place ? 0.94 : 1,
  opacity: 1,
});

/** Three real project screens on a slow carousel: each takes its turn at the front. They shift with the pointer. */
function ScreenFan() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const visible = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const [front, setFront] = useState(FAN.length - 1);
  useEffect(() => {
    if (!visible || still) return;
    const id = setInterval(() => setFront((f) => (f + 1) % FAN.length), 3600);
    return () => clearInterval(id);
  }, [visible, still]);
  return (
    <div ref={ref} className="absolute inset-0">
     <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent_96%)]" style={{ perspective: 1100 }}>
      <div aria-hidden className="why-breathe absolute left-1/2 top-6 h-48 w-3/4 -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,color-mix(in_srgb,var(--accent-glow)_24%,transparent),transparent)]" />
      {FAN.map((p, i) => {
        const step = (i - front + FAN.length) % FAN.length;
        const place = step === 2 ? -1 : step;
        return (
          <motion.div
            key={p.slug}
            initial={{ x: "-50%", y: 90, z: 0, rotateY: 0, rotateZ: 0, scale: 0.88, opacity: 0 }}
            animate={seen ? seat(place) : undefined}
            transition={still ? { duration: 0 } : { type: "spring", stiffness: 62, damping: 15, mass: 1 }}
            style={{ zIndex: place === 0 ? 3 : place === 1 ? 2 : 1 }}
            className="absolute left-1/2 top-9 w-[62%] max-w-[22rem]"
          >
            <div className="why-drift" style={{ "--depth": place ? 5 : 13, "--spread": `${place * 14}px` } as CSSProperties}>
              <div className="relative overflow-hidden rounded-xl border border-white/20 shadow-[0_30px_60px_-14px_rgba(0,0,0,0.95),0_0_0_1px_rgba(0,0,0,0.6)]">
                <BrowserBar label={p.title} />
                <div className="relative aspect-[16/10]">
                  <Image src={p.cover!} alt="" fill sizes="360px" className="object-cover object-top" />
                  <div className={`absolute inset-0 bg-black transition-opacity duration-700 ${place ? "opacity-45" : "opacity-0"}`} />
                </div>
                {/* Remounts at the front, so a glint crosses the screen as it arrives. */}
                {place === 0 && seen && <span key={front} aria-hidden className="why-glint" />}
              </div>
            </div>
          </motion.div>
        );
      })}
     </div>
      <div aria-hidden className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
        {FAN.map((p, i) => (
          <span key={p.slug} className={`h-1 rounded-full transition-all duration-500 ${i === front ? "w-6 bg-accent-light" : "w-1.5 bg-white/40"}`} />
        ))}
      </div>
    </div>
  );
}

let loadTime: number | null = null;
function readLoadTime() {
  if (loadTime === null) {
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (entry?.domContentLoadedEventEnd > 0) loadTime = entry.domContentLoadedEventEnd;
  }
  return loadTime;
}
function onLoaded(done: () => void) {
  const id = setTimeout(done, 0);
  window.addEventListener("load", done);
  return () => {
    clearTimeout(id);
    window.removeEventListener("load", done);
  };
}

/** Runs like a car's dial at ignition: sweeps to full, then falls back to the reading. `fill` and `count` are 0..1. */
function useIgnition(fill: number, run: boolean, still: boolean) {
  const [level, setLevel] = useState(0);
  const [count, setCount] = useState(0);
  const [turn, setTurn] = useState(0);
  const busy = useRef(false);
  useEffect(() => {
    if (!run) return;
    busy.current = true;
    // Every new value redraws the whole dial, so phones move it in coarser steps.
    const steps = isPocket() ? 30 : 600;
    const snap = (v: number) => (v >= 1 ? 1 : Math.round(v * steps) / steps);
    const needle = animate(0, still ? fill : [0, 1, fill], {
      duration: still ? 0 : 2.3,
      times: still ? undefined : [0, 0.42, 1],
      ease: still ? undefined : ["easeInOut", [0.34, 1.3, 0.5, 1]],
      onUpdate: (v) => setLevel(snap(Math.max(0, v))),
      onComplete: () => {
        busy.current = false;
      },
    });
    const number = animate(0, 1, { duration: still ? 0 : 1.5, delay: still ? 0 : 0.8, ease, onUpdate: (v) => setCount(snap(v)) });
    return () => {
      needle.stop();
      number.stop();
    };
  }, [fill, run, still, turn]);
  return { level, count, replay: () => !busy.current && !still && setTurn((t) => t + 1) };
}

const polar = (angle: number, r: number) => `${(120 + Math.cos(angle) * r).toFixed(2)} ${(124 - Math.sin(angle) * r).toFixed(2)}`;

/** Load time of the first page of this visit, measured by the visitor's own browser. */
function LoadGauge() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const still = Boolean(useReducedMotion());
  const ms = useSyncExternalStore(onLoaded, readLoadTime, () => null);
  const fill = ms === null ? 0 : Math.max(0.06, 1 - Math.min(ms, 4000) / 4000);
  const { level, count: progress, replay } = useIgnition(fill, seen && ms !== null, still);
  const tip = Math.PI * (1 - level);
  const arc = `M ${polar(Math.PI, 112)} A 112 112 0 0 1 ${polar(0, 112)}`;
  return (
    <div ref={ref} onPointerEnter={replay} className="absolute inset-0 flex items-end justify-center">
      <div aria-hidden className="absolute -bottom-6 h-52 w-80 bg-[radial-gradient(50%_50%_at_50%_50%,color-mix(in_srgb,var(--accent-glow)_24%,transparent),transparent)]" style={{ opacity: 0.35 + level * 0.65 }} />
      <svg viewBox="-6 0 252 136" aria-hidden className="absolute bottom-4 w-[min(24rem,90%)] overflow-visible">
        <defs>
          <linearGradient id="why-arc" x1="0" x2="1">
            <stop offset="0" stopColor="#4D7500" />
            <stop offset="0.6" stopColor="#9CE61A" />
            <stop offset="1" stopColor="#efebe3" />
          </linearGradient>
          <filter id="why-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>
        <path d={arc} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="3" strokeLinecap="round" />
        {level > 0.005 && (
          <>
            <path d={arc} pathLength={1} fill="none" stroke="url(#why-arc)" strokeWidth="5" strokeDasharray={`${level} 2`} opacity="0.65" filter="url(#why-glow)" />
            <path d={arc} pathLength={1} fill="none" stroke="url(#why-arc)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${level} 2`} />
          </>
        )}
        {Array.from({ length: 61 }, (_, i) => {
          const a = Math.PI * (1 - i / 60);
          const long = i % 15 === 0;
          const half = i % 5 === 0;
          const lit = i / 60 <= level;
          const [x1, y1] = polar(a, long ? 89 : half ? 94 : 98).split(" ");
          const [x2, y2] = polar(a, 104).split(" ");
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={long ? 2 : 1} strokeLinecap="round" stroke={lit ? "#9CE61A" : "rgba(255,255,255,0.18)"} opacity={lit && !half ? 0.6 : 1} />;
        })}
        {level > 0.005 && (
          <g transform={`translate(${polar(tip, 112)})`}>
            <circle r="7" fill="#efebe3" opacity="0.45" filter="url(#why-glow)" />
            <circle r="3.4" fill="#fff" />
          </g>
        )}
      </svg>
      <p className="relative pb-7 text-center">
        <span className="font-anton block text-[4.25rem] leading-none tabular-nums text-[#efebe3]">
          {ms === null ? "–" : ((ms / 1000) * progress).toFixed(2)}
          <span className="ml-1 text-2xl text-muted">s</span>
        </span>
        <span className="mt-2.5 block text-xs text-muted">your first page load</span>
      </p>
    </div>
  );
}

/** Full-page capture of Aster & Moss. */
const FULL = { width: 797, height: 1440 };
const SIZES = [
  { width: "80%", height: "76%", radius: 12, name: "Desktop", px: "1440" },
  { width: "50%", height: "80%", radius: 16, name: "Tablet", px: "820" },
  { width: "29%", height: "83%", radius: 20, name: "Phone", px: "390" },
];

/** A real project refitting itself to a desktop, a tablet and a phone. */
function Refit() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const [size, setSize] = useState(0);
  const { width, height, radius, name, px } = SIZES[size];
  return (
    <div ref={ref} className="absolute inset-0 flex items-end justify-center">
      <div aria-hidden className="absolute bottom-0 h-44 w-3/4 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(239,235,227,0.1),transparent)]" />
      <div className="font-mono-ui absolute inset-x-7 top-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-white/55">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
            {name}
          </motion.span>
        </AnimatePresence>
        <span className="relative h-px flex-1 bg-white/15">
          {/* Its end starts the next size, so the loop stops when the tile is off screen. */}
          <motion.span
            key={`${size}-${visible}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: visible && !still ? 1 : 0 }}
            transition={{ duration: 3, ease: "linear" }}
            onAnimationComplete={() => visible && !still && setSize((s) => (s + 1) % SIZES.length)}
            className="absolute inset-0 origin-left bg-accent-light"
          />
        </span>
        <span className="tabular-nums">{px} px</span>
      </div>
      <motion.div
        initial={false}
        animate={{ width, height, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
        transition={{ type: "spring", stiffness: 120, damping: 19 }}
        className="relative flex flex-col overflow-hidden border-[3px] border-b-0 border-[#2c2c2c] bg-[#0b0b0b] shadow-[0_-1px_0_1px_rgba(255,255,255,0.14),0_-18px_50px_-14px_rgba(0,0,0,0.9)]"
      >
        {size === 2 ? (
          <span className="absolute left-1/2 top-1.5 z-10 h-2 w-8 -translate-x-1/2 rounded-full bg-black" />
        ) : (
          <BrowserBar label="Aster & Moss" />
        )}
        <div className="relative flex-1">
          {[false, true].map((phone) => (
            <motion.div key={String(phone)} initial={false} animate={{ opacity: (size === 2) === phone ? 1 : 0 }} transition={{ duration: 0.45 }} className="absolute inset-0">
              {phone ? (
                <Image src="/projects/aster-moss/mobile-2.jpg" alt="" fill sizes="140px" className="object-cover object-top" />
              ) : (
                // The whole page, so it can be scrolled inside the frame.
                <motion.div
                  key={size}
                  initial={{ y: "0%" }}
                  animate={{ y: visible && !still && size !== 2 ? "-16%" : "0%" }}
                  transition={{ duration: 2.1, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
                >
                  <Image src="/projects/aster-moss/full.jpg" alt="" width={FULL.width} height={FULL.height} sizes="340px" className="h-auto w-full" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const ROWS = [58, 74, 46, 66];

/** Row-level access: a signed-in person reads their own row and nothing else. */
function Rows() {
  return (
    <div className="absolute inset-x-7 top-7">
      <ul className="space-y-2.5">
        {ROWS.map((w, i) => {
          const own = i === 1;
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease }}
              style={{ "--row": i } as CSSProperties}
              data-own={own || undefined}
              className={`why-row relative flex h-11 items-center gap-3 overflow-hidden rounded-xl border px-3 ${
                own
                  ? "z-10 scale-[1.03] border-accent-light/50 bg-[linear-gradient(100deg,rgba(156,230,26,0.22),rgba(156,230,26,0.07))] shadow-[0_14px_34px_-14px_rgba(156,230,26,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]"
                  : "border-white/[0.08] bg-white/[0.025]"
              }`}
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${own ? "bg-accent-light text-black" : "bg-white/[0.06] text-white/40"}`}>
                {own ? <User aria-hidden className="h-3.5 w-3.5" /> : <Lock aria-hidden className="h-3 w-3" />}
              </span>
              {own ? (
                <>
                  <span className="text-xs font-semibold text-white">Your data</span>
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 380, damping: 16, delay: 1.1 }}
                    className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-accent-light text-black"
                  >
                    <Check aria-hidden className="h-3 w-3" strokeWidth={3} />
                  </motion.span>
                  <span aria-hidden className="why-shimmer" />
                </>
              ) : (
                <>
                  <span aria-hidden style={{ width: `${w * 0.6}%` }} className="h-2 rounded-full bg-white/[0.13] blur-[2px]" />
                  <span aria-hidden className="ml-auto h-2 w-9 rounded-full bg-white/[0.09] blur-[2px]" />
                </>
              )}
            </motion.li>
          );
        })}
      </ul>
      {/* The access check passing down the table. */}
      <span aria-hidden className="why-scan" />
    </div>
  );
}

const bubble = "why-talk absolute rounded-2xl px-3.5 py-2 text-xs font-medium shadow-[0_14px_30px_-12px_rgba(0,0,0,0.9)]";

/** Nobody in between: a question goes one way along the line and the answer comes back. */
function DirectLine() {
  const face = "relative flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-full border";
  return (
    <div className="absolute inset-0">
      <p className={`${bubble} left-7 top-7 rounded-bl-md border border-white/10 bg-[#242424] text-white`}>Can we change this?</p>
      <span aria-hidden className="why-typing absolute bottom-5 right-7 flex gap-1 rounded-2xl rounded-br-md bg-[#efebe3] px-3.5 py-3">
        {[0, 1, 2].map((i) => (
          <i key={i} style={{ animationDelay: `${i * 0.14}s` }} />
        ))}
      </span>
      <p className={`${bubble} bottom-5 right-7 rounded-br-md bg-[#efebe3] text-black`} style={{ "--wait": "2.6s" } as CSSProperties}>
        Yes, I&apos;ll do it myself.
      </p>
      <div className="absolute inset-0 flex items-center justify-center gap-3 px-8">
        <span className={`${face} border-white/20 bg-[radial-gradient(120%_120%_at_30%_0%,#2b2b2b,#0b0b0b)] text-sm font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]`}>You</span>
        <span aria-hidden className="relative h-px flex-1 bg-gradient-to-r from-white/10 via-white/30 to-white/10">
          <span className="why-signal" />
          <span className="why-signal why-reply" />
        </span>
        <span className="relative">
          <span aria-hidden className="why-ring" />
          <span aria-hidden className="why-ring" style={{ animationDelay: "1.3s" }} />
          <Monogram className="why-face h-[4.5rem] w-[4.5rem] text-3xl" />
        </span>
      </div>
    </div>
  );
}

export function WhyChooseMe() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="why-aurora left-[-10%] top-[18%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(128,194,0,0.17),transparent)]" />
        <span className="why-aurora right-[-12%] top-[42%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(239,235,227,0.08),transparent)] [animation-delay:-9s]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">
            Why Choose Me
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            <Words>Every reason to trust the build.</Words>
          </h2>
        </Reveal>

        <div onPointerMove={trackPointer} onPointerLeave={releasePointer} className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <Tile icon={Layers3} title="Premium UI" text="Each product gets a look of its own. These three are live, and you can open them from Portfolio." className="lg:col-span-3">
            <ScreenFan />
          </Tile>
          <Tile icon={Gauge} title="Lightning Fast" text="Pages are prepared ahead of time and 3D loads only when you reach it." className="lg:col-span-3" delay={0.08}>
            <LoadGauge />
          </Tile>
          <Tile icon={MonitorSmartphone} title="Responsive" text="One layout that fits a desk, a lap and a hand." className="lg:col-span-2">
            <Refit />
          </Tile>
          <Tile icon={Lock} title="Secure Backend" text="Rules in the database decide who can read each row." className="lg:col-span-2" delay={0.08}>
            <Rows />
          </Tile>
          <Tile icon={MessagesSquare} title="Direct Communication" text="You talk to the person who writes the code." className="md:col-span-2 lg:col-span-2" delay={0.16}>
            <DirectLine />
          </Tile>
        </div>
      </div>

      <div className="marquee-mask mt-12 overflow-hidden">
        <ul className="marquee-row flex w-max gap-5">
          {[0, 1].map((copy) =>
            ALSO.map((item) => (
              <li key={`${copy}-${item}`} aria-hidden={copy === 1 || undefined} className="flex items-center gap-5 whitespace-nowrap font-display text-2xl font-bold tracking-tight text-white/45 sm:text-3xl">
                {item}
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
