"use client";

import { motion } from "framer-motion";
import { PhotoFrame } from "../PhotoFrame";

export function AboutHero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden border-b border-white/5 noise-grid">
      <div className="absolute inset-y-0 right-0 hidden w-3/5 lg:block">
        <PhotoFrame
          src="/images/about-hero-render.jpg"
          alt="Mirsub Javed working across full stack development and AI engineering"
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

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-6 pb-20 pt-32 md:px-10 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.25em] text-accent"
        >
          About Me
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-balance mt-5 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          A software engineer who builds AI systems &amp; products.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-muted sm:text-lg"
        >
          I&apos;m Mirsub Javed — a Software Engineer &amp; Full Stack Developer building scalable web applications, AI-powered tools, custom software launchers, and high-performance products.
        </motion.p>
      </div>
    </section>
  );
}
