"use client";

import { motion } from "framer-motion";
import { PhotoFrame } from "../PhotoFrame";

export function ServicesHero() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden border-b border-white/5 noise-grid">
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -top-40 right-[-10%] h-[550px] w-[550px] rounded-full border-2 border-accent/60 blur-[2px] [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -24, 20, 0], y: [0, 18, -16, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-accent/25 blur-[140px]"
      />

      <div className="absolute inset-y-0 right-0 hidden w-3/5 lg:block">
        <PhotoFrame
          src="/images/services-hero-render.jpg"
          alt="Visual representing full stack development and AI engineering services"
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
          My Services
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-balance mt-5 max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          What I do.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-muted sm:text-lg"
        >
          From concept to launch — full stack development, AI integration,
          SaaS platforms and CRM dashboards, all delivered end-to-end by one
          engineer who stays with your project from the first sprint to
          long-term support.
        </motion.p>
      </div>
    </section>
  );
}
