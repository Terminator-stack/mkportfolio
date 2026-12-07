"use client";

import { ArrowRight } from "lucide-react";
import { PageHero } from "../heroes/PageHero";
import { ContactVisual } from "../heroes/HeroVisuals";
import { SITE } from "@/lib/site";

export function ContactHero() {
  return (
    <PageHero
      eyebrow="Get In Touch"
      title={<>Let&apos;s build <span className="text-accent-gradient">something great</span> together.</>}
      description={<>Have a project in mind? Whether it&apos;s a web app, a SaaS platform, a dashboard or an AI-powered tool — fill out the form or reach out directly, and let&apos;s talk about how to bring it to life.</>}
      visual={<ContactVisual />}
    >
      <a href="#contact-form" className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
        Send a Message <ArrowRight className="h-4 w-4" />
      </a>
      <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10">
        Email Me
      </a>
    </PageHero>
  );
}
