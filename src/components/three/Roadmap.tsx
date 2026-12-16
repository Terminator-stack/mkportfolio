"use client";

import dynamic from "next/dynamic";
import { CheckCircle2 } from "lucide-react";
import { useRef, useState } from "react";
import { AnimatePresence, useMotionValueEvent, useScroll, useTransform, motion, type Variants } from "framer-motion";
import { ROADMAP, type RoadmapStep } from "@/data/roadmap";
import { Reveal, Words } from "../Reveal";
import { SceneMount } from "./SceneMount";
import { RoadmapStills } from "./RoadmapStills";
import { usePocket, useReducedMotionPref, useWebGL } from "./hooks";

const RoadmapScene = dynamic(() => import("./RoadmapScene"), { ssr: false });

const LAST = ROADMAP.length - 1;
/** Extra scroll after the last stop, used for the lift-off. */
const FINALE = 0.8;
const SPAN = LAST + FINALE;

/** Scroll progress to road position: rests at each stop, travels in between. */
function toStop(progress: number) {
  const raw = Math.min(LAST, progress * SPAN);
  const i = Math.floor(raw);
  const f = Math.min(1, Math.max(0, (raw - i - 0.28) / 0.44));
  return i + f * f * (3 - 2 * f);
}

const EASE = [0.16, 1, 0.3, 1] as const;
const card: Variants = {
  hidden: { opacity: 0, y: 34, rotateX: 12, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: EASE, staggerChildren: 0.06, delayChildren: 0.08 } },
  gone: { opacity: 0, y: -22, filter: "blur(8px)", transition: { duration: 0.3, ease: "easeIn" } },
};
/** Without the blur, which phones redraw on every frame. */
const pocketCard: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, staggerChildren: 0.04 } },
  gone: { opacity: 0, y: -16, transition: { duration: 0.2, ease: "easeIn" } },
};
const line: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function StepBody({ step }: { step: RoadmapStep }) {
  return (
    <>
      <motion.p variants={line} className="mt-2 text-[14px] leading-relaxed text-muted sm:mt-3 sm:text-base">{step.detail}</motion.p>
      <ul className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-2.5">
        {step.work.map((w) => (
          <motion.li variants={line} key={w} className="flex items-center gap-2.5 text-[14px] text-white sm:text-sm">
            <CheckCircle2 aria-hidden className="h-4 w-4 shrink-0 text-accent" />
            {w}
          </motion.li>
        ))}
      </ul>
      <motion.p variants={line} className="mt-3 border-t border-white/10 pt-3 text-[14px] leading-relaxed text-white sm:mt-5 sm:pt-4 sm:text-sm">
        <span className="text-muted">You get: </span>
        <span className="font-semibold">{step.outcome}</span>
      </motion.p>
    </>
  );
}

function Heading() {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow">How I Work</p>
      <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>My process, from brief to launch.</Words></h2>
    </Reveal>
  );
}

/** Plain version for reduced motion and browsers without WebGL. */
function RoadmapList() {
  return (
    <section id="roadmap" className="relative scroll-mt-20 border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Heading />
        <ol className="mt-16 grid gap-6 md:grid-cols-2">
          {ROADMAP.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-surface-2 p-8">
              <span className="text-5xl font-extrabold text-white/10">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
              <StepBody step={step} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function RoadmapJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onPocket = usePocket();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const travel = useTransform(scrollYProgress, toStop);
  const fill = useTransform(travel, (t) => t / LAST);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.round(toStop(p))));

  function goTo(i: number) {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / SPAN) * (el.offsetHeight - window.innerHeight) + 2, behavior: "smooth" });
  }

  return (
    <section id="roadmap" className="relative scroll-mt-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-24 md:px-10 md:pt-32 lg:px-16">
        <Heading />
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Eight steps, laid out on one long desk. Keep scrolling to walk along it. The screens and papers are samples based on Stockroom, one of my own
          projects.
        </p>
        <a href="#after-roadmap" className="mt-3 inline-block py-3 text-sm font-semibold text-muted transition-colors hover:text-white">
          Skip this section ↓
        </a>
      </div>

      <div ref={ref} style={{ height: `${SPAN * 48 + 70}vh` }} className="relative">
        <div className="sticky top-0 h-svh overflow-clip">
          <SceneMount className="h-full" ahead={4200} pocket={<div className="hidden pocket:block"><RoadmapStills travel={travel} /></div>}>
            {(state) => (
              <RoadmapScene
                {...state}
                stop={() => toStop(scrollYProgress.get())}
                launch={() => Math.max(0, (scrollYProgress.get() * SPAN - LAST) / FINALE)}
              />
            )}
          </SceneMount>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--background)_40%,transparent_58%)] [@media(max-height:700px)]:max-lg:bg-[linear-gradient(to_top,var(--background)_54%,transparent_70%)] lg:bg-[linear-gradient(to_right,var(--background)_28%,transparent_54%)]"
          />

          <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl px-6 pb-5 pt-20 md:px-10 lg:items-center lg:px-16 lg:pb-0">
            <div className="relative h-full w-full lg:max-w-[24rem] xl:max-w-[30rem]">
              <AnimatePresence initial={false}>
                {ROADMAP.map((step, i) =>
                  i === active ? (
                    <motion.article
                      key={step.title}
                      variants={onPocket ? pocketCard : card}
                      initial="hidden"
                      animate="show"
                      exit="gone"
                      style={{ transformPerspective: 900 }}
                      className="absolute inset-x-0 bottom-0 pr-9 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:rounded-2xl lg:border lg:border-white/10 lg:bg-surface-2/80 lg:p-7 lg:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] lg:backdrop-blur-md xl:p-8"
                    >
                      <motion.p variants={line} className="flex items-baseline justify-between text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                        Step {i + 1} of {ROADMAP.length}
                        <span aria-hidden className="font-display text-5xl font-extrabold tracking-normal text-white/10 max-lg:hidden">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </motion.p>
                      <motion.h3 variants={line} className="mt-1 text-[1.6rem] font-extrabold leading-tight tracking-tight text-white sm:mt-2 sm:text-4xl lg:text-3xl xl:text-4xl">
                        {step.title}
                      </motion.h3>
                      <StepBody step={step} />
                    </motion.article>
                  ) : null,
                )}
              </AnimatePresence>
            </div>
          </div>

          <nav aria-label="Roadmap steps" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 sm:right-6 lg:bg-transparent lg:left-4 lg:right-auto">
            <div aria-hidden className="absolute bottom-4 left-1/2 top-4 w-px -translate-x-1/2 bg-white/15">
              <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-accent" />
            </div>
            <ol>
              {ROADMAP.map((step, i) => (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Step ${i + 1}: ${step.title}`}
                    aria-current={i === active ? "step" : undefined}
                    className="group relative flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span
                      className={`rounded-full border transition-all duration-300 ${
                        i === active
                          ? "h-3.5 w-3.5 border-accent bg-accent"
                          : i < active
                            ? "h-2.5 w-2.5 border-accent bg-accent"
                            : "h-2.5 w-2.5 border-foreground/40 bg-background group-hover:border-foreground"
                      }`}
                    />
                    <span className="pointer-events-none absolute right-full mr-2 hidden lg:left-full lg:right-auto lg:ml-2 whitespace-nowrap rounded-lg bg-surface-2 px-2.5 py-1 text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
                      {step.title}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
      <div id="after-roadmap" />
    </section>
  );
}

/** Scroll-driven 3D roadmap of how a project is built. */
export function Roadmap() {
  const webgl = useWebGL();
  const still = useReducedMotionPref();
  const onPocket = usePocket();
  return (webgl || onPocket) && !still ? <RoadmapJourney /> : <RoadmapList />;
}
