"use client";

import Image from "next/image";
import { Gauge, Layers3, Lock, MessagesSquare, MonitorSmartphone, User } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { PROJECTS } from "@/data/projects";
import { Reveal, Words } from "./Reveal";
import { TiltCard } from "./TiltCard";

const ease = [0.22, 1, 0.36, 1] as const;
const ALSO = ["Scalable Architecture", "AI Integration", "SEO Optimized", "Clean Code", "Modern Technologies", "Long-Term Support", "Business-Oriented Solutions"];
const FAN = ["aster", "instaleadflow", "stockroom"]
  .map((key) => PROJECTS.find((p) => p.cover && p.slug.startsWith(key)))
  .filter((p) => p !== undefined);

function Tile({ icon: Icon, title, text, children, className = "", delay = 0 }: { icon: typeof Gauge; title: string; text: string; children: ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal from="flip" delay={delay} className={`h-full ${className}`}>
      <TiltCard tiltStrength={3} className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface-2">
        <div className="relative h-60 overflow-hidden">{children}</div>
        <div className="p-7 pt-5">
          <h3 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white">
            <Icon aria-hidden className="h-5 w-5 text-accent" /> {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
        </div>
      </TiltCard>
    </Reveal>
  );
}

/** Three real project screens that open like a hand of cards. */
function ScreenFan() {
  return (
    <motion.div initial="closed" whileInView="open" viewport={{ once: true, amount: 0.6 }} className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_72%,transparent)]" style={{ perspective: 1000 }}>
      {FAN.map((p, i) => {
        const side = i - 1;
        // The last one drawn sits in the middle, in front of the other two.
        const place = i === 2 ? 0 : side === 0 ? 1 : -1;
        return (
          <motion.div
            key={p.slug}
            variants={{ closed: { x: "-50%", y: 60, rotate: 0, opacity: 0 }, open: { x: `${-50 + place * 46}%`, y: place ? 26 : 0, rotate: place * 7, opacity: 1 } }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
            className="absolute left-1/2 top-9 aspect-[16/10] w-[62%] max-w-[22rem] overflow-hidden rounded-xl border border-white/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)]"
          >
            <Image src={p.cover!} alt="" fill sizes="360px" className="object-cover object-top" />
          </motion.div>
        );
      })}
    </motion.div>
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

/** Load time of the first page of this visit, measured by the visitor's own browser. */
function LoadGauge() {
  const ms = useSyncExternalStore(onLoaded, readLoadTime, () => null);
  const fill = ms === null ? 0 : Math.max(0.06, 1 - Math.min(ms, 4000) / 4000);
  return (
    <div className="absolute inset-0 flex items-end justify-center">
      <svg viewBox="0 0 240 132" aria-hidden className="absolute bottom-3 w-[min(23rem,88%)]">
        {Array.from({ length: 41 }, (_, i) => {
          const a = Math.PI * (1 - i / 40);
          const long = i % 10 === 0;
          const lit = i / 40 <= fill;
          const r = long ? 88 : 94;
          const at = (d: number) => [(120 + Math.cos(a) * d).toFixed(2), (124 - Math.sin(a) * d).toFixed(2)];
          const [x1, y1] = at(r);
          const [x2, y2] = at(106);
          return (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth={long ? 2.2 : 1.4}
              strokeLinecap="round"
              initial={{ stroke: "rgba(255,255,255,0.14)" }}
              whileInView={{ stroke: lit ? "#9CE61A" : "rgba(255,255,255,0.14)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: 0.3 + i * 0.025 }}
            />
          );
        })}
      </svg>
      <p className="relative pb-6 text-center">
        <span className="font-display block text-6xl font-extrabold tabular-nums tracking-tight text-white">
          {ms === null ? "–" : (ms / 1000).toFixed(2)}
          <span className="ml-1 text-2xl text-muted">s</span>
        </span>
        <span className="mt-1 block text-xs text-muted">your first page load</span>
      </p>
    </div>
  );
}

const SIZES = [
  { width: "78%", height: "74%", columns: 3 },
  { width: "46%", height: "80%", columns: 2 },
  { width: "25%", height: "84%", columns: 1 },
];

/** One layout that keeps refitting itself to a desktop, a tablet and a phone. */
function Refit() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const [size, setSize] = useState(0);
  const { width, height, columns } = SIZES[size];
  return (
    <div ref={ref} className="absolute inset-0 flex items-end justify-center">
      <motion.div
        initial={false}
        animate={{ width, height }}
        transition={{ duration: 0.9, ease }}
        className="flex flex-col gap-2 overflow-hidden rounded-t-xl border border-b-0 border-white/20 bg-background p-3"
      >
        {/* Its end starts the next size, so the loop stops when the tile is off screen. */}
        <motion.div
          key={`${size}-${visible}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: visible && !still ? 1 : 0 }}
          transition={{ duration: 2.4, ease: "linear" }}
          onAnimationComplete={() => visible && !still && setSize((s) => (s + 1) % SIZES.length)}
          className="h-0.5 w-full shrink-0 origin-left rounded-full bg-accent"
        />
        <div className="h-9 shrink-0 rounded-md bg-gradient-to-r from-accent/50 to-accent/10" />
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {Array.from({ length: 6 }, (_, i) => (
            <motion.div key={i} layout transition={{ duration: 0.9, ease }} className="h-12 rounded-md bg-white/[0.09]" />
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
    <ul className="absolute inset-x-7 top-8 space-y-2.5">
      {ROWS.map((w, i) => {
        const own = i === 1;
        return (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease }}
            className={`flex h-10 items-center gap-3 rounded-lg border px-3.5 ${own ? "border-accent/60 bg-accent/15" : "border-white/10 bg-black/30"}`}
          >
            {own ? <User aria-hidden className="h-3.5 w-3.5 text-accent-light" /> : <Lock aria-hidden className="h-3.5 w-3.5 text-white/35" />}
            {own ? (
              <span className="text-xs font-semibold text-white">Your data</span>
            ) : (
              <span aria-hidden style={{ width: `${w}%` }} className="h-2 rounded-full bg-white/10" />
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}

function DirectLine() {
  const face = "relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border";
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-3 px-8 pt-4">
      <span className={`${face} border-white/20 bg-black/40 text-sm font-bold text-white`}>You</span>
      <span aria-hidden className="relative h-px flex-1 bg-white/20">
        <span className="line-pulse absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-accent-light" />
      </span>
      <span className={`${face} border-accent/60`}>
        <Image src="/images/mirsub-portrait.jpg" alt="Mirsub Khan" fill sizes="80px" className="object-cover object-top" />
      </span>
    </div>
  );
}

export function WhyChooseMe() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Why Choose Me
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            <Words>Every reason to trust the build.</Words>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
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
