"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useInView, useMotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { MarqueeRows } from "../WorkMarquee";
import { PROJECTS } from "@/data/projects";
import { Words } from "../Reveal";
import { PocketRing } from "./PocketRing";
import { SceneMount } from "./SceneMount";
import { useReducedMotionPref } from "./hooks";

const RingScene = dynamic(() => import("./RingScene"), { ssr: false });

const ITEMS = PROJECTS.filter((p) => p.cover);
const COVERS = ITEMS.map((p) => p.cover!);
const N = ITEMS.length;
const mod = (i: number) => ((i % N) + N) % N;

/** Time each project stays in front while the ring turns by itself. */
const HOLD = 3200;

/** Every project on a slowly turning 3D ring: drag, use the arrows, or click a screen. */
export function WorkRing() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const drag = useRef(0);
  const swipe = useMotionValue(0);
  const start = useRef<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.3 });
  const still = useReducedMotionPref();
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const turning = playing && !still;

  // `index` restarts the wait, so a manual move is never followed at once by an automatic one.
  useEffect(() => {
    if (!turning || held || !inView) return;
    const id = setTimeout(() => start.current === null && setIndex((i) => i + 1), HOLD);
    return () => clearTimeout(id);
  }, [turning, held, inView, index]);

  const current = ITEMS[mod(index)];

  // Clicks on panels are ignored after a real drag (handled by the scene's own delta check).
  function down(e: PointerEvent<HTMLDivElement>) {
    start.current = e.clientX;
  }

  useEffect(() => {
    function move(e: globalThis.PointerEvent) {
      if (start.current === null) return;
      drag.current = (start.current - e.clientX) / 330;
      swipe.set(drag.current);
    }
    function up() {
      if (start.current === null) return;
      const moved = drag.current;
      start.current = null;
      drag.current = 0;
      swipe.set(0);
      // Any clear swipe moves at least one panel.
      const steps = Math.abs(moved) > 0.12 ? Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved))) : 0;
      if (steps) setIndex((i) => i + steps);
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [swipe]);

  function pick(panel: number) {
    const here = mod(index);
    if (panel === here) {
      router.push(`/portfolio/${ITEMS[panel].slug}`);
      return;
    }
    let d = panel - here;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    setIndex(index + d);
  }

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-accent hover:text-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light";

  return (
    <section ref={section} id="work" aria-label="Selected work" className="relative scroll-mt-20 overflow-hidden border-t border-white/5 py-16 md:py-24">
      <div aria-hidden className="section-glow absolute inset-0" />
      <div className="relative mx-auto flex max-w-7xl items-end justify-between gap-6 px-6 md:px-10 lg:px-16">
        <div>
          <p className="eyebrow">Selected Work</p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"><Words>
            {PROJECTS.length} products, designed &amp; shipped.
          </Words></h2>
        </div>
        <Link
          href="/portfolio"
          className="shrink-0 py-2 text-sm font-semibold text-muted transition-colors hover:text-white"
        >
          Browse all →
        </Link>
      </div>

      <div
        onPointerDown={down}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        className="relative mt-2 cursor-grab sm:mt-4 touch-pan-y select-none active:cursor-grabbing">
        <SceneMount
          className="h-[340px] pocket:h-[272px] sm:h-[440px] sm:pocket:h-[360px] lg:h-[540px] lite-wide:h-[500px]"
          pocket={<PocketRing covers={COVERS} index={index} drag={swipe} onPick={pick} still={still} />}
          fallback={
            <div className="flex h-[340px] items-center sm:h-[440px] lg:h-[540px]">
              <MarqueeRows />
            </div>
          }
        >
          {(state) => <RingScene {...state} covers={COVERS} index={index} drag={drag} onPick={pick} />}
        </SceneMount>
      </div>

      <div className="relative mx-auto flex max-w-2xl items-center justify-between gap-4 px-6">
        <button type="button" onClick={() => setIndex((i) => i - 1)} aria-label="Previous project" className={arrow}>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div aria-live={turning ? "off" : "polite"} className="min-h-[7.5rem] flex-1 text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <p className="font-display text-xl font-extrabold text-white sm:text-2xl">{current.title}</p>
              <p className="mt-1 text-sm text-muted">{current.subtitle}</p>
              <Link
                href={`/portfolio/${current.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 min-h-11 px-6 text-[13px] font-semibold text-accent-light transition-colors hover:bg-accent/20"
              >
                Open case study <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" onClick={() => setIndex((i) => i + 1)} aria-label="Next project" className={arrow}>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {!still && (
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="relative mx-auto mt-2 flex min-h-11 items-center gap-2 px-4 text-xs font-medium text-muted transition-colors hover:text-white"
        >
          {playing ? <Pause aria-hidden className="h-3.5 w-3.5" /> : <Play aria-hidden className="h-3.5 w-3.5" />}
          {playing ? "Pause rotation" : "Rotate"}
        </button>
      )}
    </section>
  );
}
