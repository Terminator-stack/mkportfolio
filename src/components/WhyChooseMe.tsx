"use client";

import { motion, type Variants } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

const REASONS = [
  "Premium UI",
  "Scalable Architecture",
  "AI Integration",
  "SEO Optimized",
  "Lightning Fast",
  "Responsive",
  "Secure Backend",
  "Clean Code",
  "Modern Technologies",
  "Long-Term Support",
  "Direct Communication",
  "Business-Oriented Solutions",
];

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function WhyChooseMe() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Why Choose Me
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Every reason to trust the build.
          </h2>
        </Reveal>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {REASONS.map((reason) => (
            <motion.div key={reason} variants={item}>
              <TiltCard
                tiltStrength={5}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-surface-2 px-6 py-5 transition-colors duration-300 hover:border-accent/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent/20">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <span className="text-base font-semibold text-white">
                  {reason}
                </span>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
