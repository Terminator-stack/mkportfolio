"use client";

import { motion } from "framer-motion";
import { PhotoFrame } from "../PhotoFrame";

export function PortfolioHero() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden border-b border-white/5 noise-grid">
      <div className="absolute inset-y-0 right-0 hidden w-3/5 lg:block">
        <PhotoFrame
          src="/images/portfolio-hero-render.jpg"
          alt="Visual representing full stack, SaaS, and AI case studies"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"
      />

      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 pb-20 pt-32 md:px-10 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.25em] text-accent"
        >
          My Portfolio
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-balance mt-5 max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Featured projects.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-muted sm:text-lg"
        >
          A selection of SaaS platforms, AI tools, CRM dashboards and
          business websites I&apos;ve designed and built for clients across
          industries — each one engineered with the same attention to
          performance, security and craft, from first sprint to final
          deployment.
        </motion.p>
      </div>
    </section>
  );
}
