"use client";

import { motion } from "framer-motion";
import { Reveal } from "../Reveal";
import { MagneticButton } from "../MagneticButton";

export function ServicesCTA() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal>
          <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-3xl border border-white/10 bg-surface-2 px-8 py-12 text-center sm:px-12 sm:py-14 md:flex-row md:justify-between md:text-left">
            <motion.div
              aria-hidden
              animate={{ x: [0, 22, -18, 0], y: [0, -12, 10, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[140px]"
            />
            <div className="relative">
              <h2 className="text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Have a project in mind?
              </h2>
              <p className="mt-3 max-w-md text-sm text-muted sm:text-base">
                Let&apos;s talk about how I can bring it to life, end to
                end.
              </p>
            </div>
            <MagneticButton
              href="/contact"
              className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white"
            >
              Get In Touch
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
