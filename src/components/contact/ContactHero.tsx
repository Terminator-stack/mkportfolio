"use client";

import { motion } from "framer-motion";
import { PhotoFrame } from "../PhotoFrame";

export function ContactHero() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden border-b border-white/5 noise-grid">
      <motion.div
        aria-hidden
        animate={{ x: [0, 26, -18, 0], y: [0, -22, 14, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-20 right-0 h-[450px] w-[450px] rounded-full bg-accent/25 blur-[140px]"
      />

      <div className="absolute inset-y-0 right-0 hidden w-3/5 lg:block">
        <PhotoFrame
          src="/images/contact-hero-render.jpg"
          alt="Visual representing ways to get in touch with Mirsub Khan"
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
          Get In Touch
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-balance mt-5 max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Let&apos;s build something amazing together.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-muted sm:text-lg"
        >
          Have a project in mind? Whether it&apos;s a full stack web
          application, a SaaS platform, a CRM dashboard, or an AI-powered
          tool — fill out the form or reach out directly, and let&apos;s
          talk about how to bring it to life.
        </motion.p>
      </div>
    </section>
  );
}
