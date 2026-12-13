"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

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

      <div className={`relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 ${scene ? "pb-6 xl:pointer-events-none xl:pb-24" : "pb-20 lg:grid-cols-[1.05fr_1fr] lg:pb-24"} pt-32 md:px-10 md:pt-36 lg:min-h-[88vh] lg:gap-10 lg:px-16`}>
        <div className={scene ? "xl:pointer-events-auto xl:max-w-[33rem]" : ""}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/50"
          >
            <span aria-hidden className="h-px w-8 bg-accent" />
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className={`font-display text-balance mt-7 text-[2.5rem] leading-[1.03] text-white sm:text-6xl ${scene ? "xl:text-[3.9rem]" : "lg:text-[4.3rem]"}`}
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease }}
            className={`text-pretty mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg ${scene ? "xl:max-w-[29rem]" : ""}`}
          >
            {description}
          </motion.p>
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease }}
              className="mt-9 flex flex-wrap gap-3"
            >
              {children}
            </motion.div>
          )}
          {stats && (
            <motion.dl
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">{s.value}</dd>
                  <dd className="mt-2 text-[10px] uppercase tracking-[0.24em] text-white/45">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          )}
        </div>

        {visual && <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          {visual}
        </motion.div>}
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
