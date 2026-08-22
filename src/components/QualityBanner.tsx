"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

export function QualityBanner() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface-2 px-8 py-14 text-center sm:px-16 sm:py-20">
            <motion.div
              aria-hidden
              animate={{ x: [0, 30, -24, 0], y: [0, -14, 10, 0] }}
              transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[140px]"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Quality Standard
            </p>
            <p className="relative mx-auto mt-6 max-w-2xl text-balance text-2xl font-bold leading-snug text-white sm:text-3xl">
              Every project comes with structured concept reviews, revision
              rounds, and full documentation at handoff — so what you
              approve is exactly what gets delivered, on time.
            </p>
            <div className="relative mt-10 flex justify-center">
              <MagneticButton
                href="#projects"
                className="inline-flex items-center justify-center rounded-xl bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white"
              >
                See Featured Work
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
