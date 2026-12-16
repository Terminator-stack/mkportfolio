"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Shared two-column hero for the inner pages.
 * Text sits on the left; a page-specific visual sits on the right
 * (below the text on phones and tablets).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  stats,
  visual,
  scene,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  stats?: { value: string; label: string }[];
  visual?: ReactNode;
  /** A backdrop that fills the section on wide screens, used in place of `visual`. */
  scene?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div aria-hidden className="absolute inset-0 noise-grid opacity-40 [mask-image:radial-gradient(60%_55%_at_30%_35%,black,transparent)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(50%_60%_at_25%_0%,color-mix(in_srgb,var(--accent)_9%,transparent),transparent)]"
      />

      <div className={`relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 ${scene ? "pb-6 xl:pointer-events-none xl:pb-24" : "pb-20 lg:grid-cols-[1.05fr_1fr] lg:pb-24"} pt-28 md:px-10 md:pt-36 lg:min-h-[88vh] lg:gap-10 lg:px-16`}>
        <div className={scene ? "xl:pointer-events-auto xl:max-w-[33rem]" : ""}>
          <p
            style={{ animationDelay: "0s" }}
            className="hero-rise inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/50"
          >
            <span aria-hidden className="h-px w-8 bg-accent" />
            {eyebrow}
          </p>
          <h1
            style={{ animationDelay: "0.08s" }}
            className={`hero-rise font-display text-balance mt-7 text-[2.5rem] leading-[1.03] text-white sm:text-6xl ${scene ? "xl:text-[3.9rem]" : "lg:text-[4.3rem]"}`}
          >
            {title}
          </h1>
          <p
            style={{ animationDelay: "0.18s" }}
            className={`hero-rise text-pretty mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg ${scene ? "xl:max-w-[29rem]" : ""}`}
          >
            {description}
          </p>
          {children && (
            <div
            style={{ animationDelay: "0.26s" }}
            className="hero-rise mt-9 flex flex-wrap gap-3"
            >
              {children}
            </div>
          )}
          {stats && (
            <dl
            style={{ animationDelay: "0.34s" }}
            className="hero-rise mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">{s.value}</dd>
                  <dd className="mt-2 text-[11px] uppercase leading-snug tracking-[0.12em] text-white/60 sm:tracking-[0.2em]">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {visual && <div
            style={{ animationDelay: "0.2s" }}
            className="hero-rise relative mx-auto w-full max-w-[560px]"
        >
          {visual}
        </div>}
      </div>
      {scene}
    </section>
  );
}

/** Frosted glass chip used inside the hero visuals. */
export function GlassChip({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute z-20 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs font-semibold text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
