"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Briefcase,
  Code2,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Rocket,
  Send,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { GlassChip } from "./PageHero";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/lib/site";

const glow =
  "absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(55%_55%_at_50%_50%,color-mix(in_srgb,var(--accent-glow)_28%,transparent),transparent)] blur-2xl";

/* ---------------------------------- About --------------------------------- */

export function AboutVisual() {
  return (
    <div className="relative aspect-[4/4.4] w-full">
      <div aria-hidden className={glow} />
      {/* Rotating ring */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[6%] rounded-full border border-dashed border-accent/30"
      />
      <div className="absolute inset-x-[14%] bottom-0 top-[6%] overflow-hidden rounded-[2.2rem] border border-white/15 bg-surface-2 shadow-[0_40px_90px_-30px_rgba(0,0,0,1)]">
        <Image
          src="/images/mirsub-portrait.jpg"
          alt={`${SITE.name}, full-stack developer`}
          fill
          priority
          sizes="(min-width: 1024px) 400px, 80vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/60 px-4 py-2.5 backdrop-blur-md">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <MapPin className="h-3.5 w-3.5 text-accent" /> {SITE.locationShort}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-accent-light">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-light" /> Open to work
          </span>
        </div>
      </div>

      <GlassChip className="left-0 top-[16%]" delay={0}>
        <Rocket className="h-4 w-4 text-accent" />
        <span>
          <span className="block text-sm font-extrabold">{PROJECTS.length} products</span>
          <span className="block text-[10px] font-medium text-white/60">designed &amp; shipped</span>
        </span>
      </GlassChip>
      <GlassChip className="right-0 top-[38%]" delay={1.2}>
        <Code2 className="h-4 w-4 text-accent" />
        <span className="font-mono text-[11px]">Next.js · React · TS</span>
      </GlassChip>
      <GlassChip className="bottom-[16%] left-[2%]" delay={2.2}>
        <Monitor className="h-4 w-4 text-accent" />
        <span className="text-[11px]">Web · Mobile · Desktop</span>
      </GlassChip>
    </div>
  );
}

/* -------------------------------- Services -------------------------------- */

const SERVICE_CARDS = [
  { icon: LayoutDashboard, title: "SaaS & Dashboards", note: "Auth, billing, admin" },
  { icon: Smartphone, title: "Responsive Web Apps", note: "320px → 4K" },
  { icon: Monitor, title: "Desktop Software", note: "Electron, launchers" },
  { icon: Sparkles, title: "AI Integration", note: "LLMs & automation" },
];

export function ServicesVisual() {
  const base = PROJECTS.find((p) => p.slug === "stockroom")?.cover;
  return (
    <div className="relative w-full sm:aspect-[5/4.4]">
      <div aria-hidden className={glow} />
      {base && (
        <div className="absolute inset-x-[4%] top-[6%] hidden aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 opacity-70 sm:block shadow-2xl [transform:perspective(1200px)_rotateY(-14deg)_rotateX(6deg)]">
          <Image src={base} alt="" fill sizes="520px" className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/50 to-black/90" />
        </div>
      )}
      <div className="relative grid grid-cols-2 gap-3 pb-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:gap-4 sm:pb-0">
        {SERVICE_CARDS.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.title}
              animate={{ y: [0, i % 2 ? -10 : -6, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              className={`rounded-2xl border border-white/15 bg-black/60 p-4 shadow-[0_25px_50px_-20px_rgba(0,0,0,1)] backdrop-blur-xl sm:p-5 ${
                i % 2 ? "translate-y-6" : ""
              }`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-gradient text-white">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <p className="mt-3 text-sm font-bold text-white sm:text-base">{c.title}</p>
              <p className="mt-0.5 text-[11px] text-white/55 sm:text-xs">{c.note}</p>
            </motion.div>
          );
        })}
      </div>
      <GlassChip className="right-[2%] top-0 max-sm:hidden" delay={0.6}>
        <BadgeCheck className="h-4 w-4 text-accent" />
        <span className="text-[11px]">Design → Build → Deploy</span>
      </GlassChip>
    </div>
  );
}

/* -------------------------------- Portfolio ------------------------------- */

export function PortfolioVisual() {
  const shots = ["swordyslauncher", "stockroom", "droplink"]
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p?.cover));
  const layout = [
    "left-0 top-[4%] w-[78%] -rotate-[6deg] z-10",
    "right-0 top-[24%] w-[78%] rotate-[4deg] z-20",
    "left-[8%] bottom-0 w-[74%] -rotate-[1deg] z-30",
  ];
  return (
    <div className="relative aspect-[5/4.6] w-full">
      <div aria-hidden className={glow} />
      {shots.map((p, i) => (
        <motion.div
          key={p.slug}
          animate={{ y: [0, i === 1 ? -12 : -7, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
          className={`absolute overflow-hidden rounded-xl border border-white/15 bg-[#0d0d0d] shadow-[0_35px_70px_-25px_rgba(0,0,0,1)] ${layout[i]}`}
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            <span className="ml-2 truncate font-mono text-[10px] text-white/45">{p.displayUrl}</span>
          </div>
          <div className="relative aspect-[16/10]">
            <Image
              src={p.cover!}
              alt={`${p.title} screenshot`}
              fill
              priority={i === 2}
              sizes="(min-width: 1024px) 440px, 75vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      ))}
      <GlassChip className="-right-1 top-0 sm:right-[2%]" delay={1}>
        <Sparkles className="h-4 w-4 text-accent" />
        <span className="text-[11px]">{PROJECTS.filter((p) => p.liveUrl).length} live demos</span>
      </GlassChip>
    </div>
  );
}

/* --------------------------------- Contact -------------------------------- */

export function ContactVisual() {
  return (
    <div className="relative w-full pb-16 sm:aspect-[5/4.1] sm:pb-0">
      <div aria-hidden className={glow} />
      <div className="relative rounded-3xl border border-white/15 bg-black/60 p-5 sm:absolute sm:inset-x-[3%] sm:top-[6%] shadow-[0_40px_90px_-30px_rgba(0,0,0,1)] backdrop-blur-xl sm:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-accent/50">
              <Image src="/images/mirsub-portrait.jpg" alt="" fill sizes="40px" className="object-cover object-top" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">{SITE.name}</p>
              <p className="flex items-center gap-1.5 text-[11px] text-accent-light">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-light" /> Available for new projects
              </p>
            </div>
          </div>
          <MessageCircle className="h-5 w-5 text-white/40" />
        </div>

        <div className="mt-5 space-y-3 text-[13px] leading-relaxed">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-4 py-2.5 text-white/85"
          >
            Hi! I need a dashboard for my business — can you help?
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6, duration: 0.5 }}
            className="max-w-[85%] rounded-2xl rounded-bl-md bg-accent-gradient px-4 py-2.5 font-medium text-white"
          >
            Absolutely. Share the idea and I&apos;ll send a plan, timeline and quote.
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ delay: 2.4, duration: 2.4, repeat: Infinity, repeatDelay: 1 }}
            className="flex w-14 items-center justify-center gap-1 rounded-full bg-white/10 py-2"
          >
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-1.5 w-1.5 rounded-full bg-white/60" />
            ))}
          </motion.div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <span className="flex-1 truncate text-xs text-white/40">Tell me about your project…</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-gradient">
            <Send className="h-3.5 w-3.5 text-white" />
          </span>
        </div>
      </div>

      <GlassChip className="bottom-0 left-0 sm:bottom-[4%]" delay={0.4}>
        <Mail className="h-4 w-4 text-accent" />
        <span className="text-[11px]">{SITE.email}</span>
      </GlassChip>
      <GlassChip className="right-0 max-sm:hidden sm:bottom-[16%]" delay={1.6}>
        <Briefcase className="h-4 w-4 text-accent" />
        <span className="text-[11px]">Freelance &amp; full-time</span>
      </GlassChip>
    </div>
  );
}
