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
      <div aria-hidden className="absolute inset-0 noise-grid opacity-60 [mask-image:radial-gradient(70%_60%_at_60%_40%,black,transparent)]" />
      <motion.div
        aria-hidden
        animate={{ x: [0, -30, 20, 0], y: [0, 20, -15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/20 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-10%] h-[420px] w-[420px] rounded-full bg-accent-dark/30 blur-[140px]"
      />

      <div className={`relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-6 ${scene ? "pb-6 xl:pointer-events-none xl:pb-24" : "pb-20 lg:grid-cols-[1.05fr_1fr] lg:pb-24"} pt-32 md:px-10 md:pt-36 lg:min-h-[88vh] lg:gap-10 lg:px-16`}>
        <div className={scene ? "xl:pointer-events-auto xl:max-w-[33rem]" : ""}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-light"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-light" />
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className={`font-display text-balance mt-6 text-[2.6rem] font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl ${scene ? "xl:text-[3.7rem]" : "lg:text-[4.2rem]"}`}
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease }}
            className={`mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg ${scene ? "xl:max-w-[29rem]" : ""}`}
          >
            {description}
          </motion.p>
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {children}
            </motion.div>
          )}
          {stats && (
            <motion.dl
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-extrabold text-white sm:text-3xl">{s.value}</dd>
                  <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">{s.label}</dd>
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
