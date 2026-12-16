"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Cpu,
  Gamepad2,
  Wrench,
  Zap,
  Server,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Drift, Reveal, Stagger, Words } from "../Reveal";
import { ChipStrip } from "../ChipStrip";
import { PhotoFrame } from "../PhotoFrame";

const SERVICES = [
  {
    number: "01 /",
    icon: BrainCircuit,
    title: "AI Development & Intent Systems",
    short: "AI systems",
    description:
      "Engineered custom AI systems, LLM multi-agent orchestration (OpenRouter), intent-based lead scoring, and automated product research engines across Amazon, eBay, TikTok Shop, and Temu.",
    features: [
      "OpenRouter AI Orchestration",
      "Intent Lead Scoring Agents",
      "Multi-Marketplace Scraping",
      "Exact Product Matching AI",
      "Automated Campaign Queues",
    ],
    image: "/projects/instaleadflow/cover.jpg",
  },
  {
    number: "02 /",
    icon: Cpu,
    title: "SaaS & Web Product Engineering",
    short: "SaaS & web",
    description:
      "Full-stack SaaS platforms, career productivity web applications, real-time analytics dashboards, and ATS resume engines built with Next.js App Router and TypeScript.",
    features: [
      "Next.js App Router & TypeScript",
      "ATS Resume & Formatting Engines",
      "Interactive Real-Time Preview",
      "Client-Side PDF Generation",
      "Responsive SaaS Dashboards",
    ],
    image: "/projects/cv-craft/cover.jpg",
  },
  {
    number: "03 /",
    icon: Gamepad2,
    title: "Gaming Software & Desktop Launchers",
    short: "Gaming & desktop",
    description:
      "Custom gaming software launchers, Minecraft client isolation, 1-click modpack installer pipelines, and dark-mode ergonomic gaming interfaces.",
    features: [
      "Custom Game Client Launcher",
      "1-Click Modpack Installer",
      "Instance Isolation & Profiles",
      "Desktop & Web Integration",
      "Gaming Software UX",
    ],
    image: "/projects/swordyslauncher/cover-2.jpg",
  },
  {
    number: "04 /",
    icon: Wrench,
    title: "Developer Tools & File Utilities",
    short: "Tools & utilities",
    description:
      "High-speed, browser-first file utility applications and conversion tools engineered for zero-server upload privacy and low memory overhead.",
    features: [
      "Client-Side Local Conversion",
      "Zero Server Upload Privacy",
      "Batch File Processing",
      "Minimalist Developer UX",
      "Fast Edge Delivery",
    ],
    image: "/projects/fiile-x/cover.jpg",
  },
  {
    number: "05 /",
    icon: Zap,
    title: "Marketing & Outreach Automation",
    short: "Automation",
    description:
      "Social media signal extraction, automated direct outreach queues, lead qualification workflows, and real-time conversion monitoring.",
    features: [
      "Social Signal Monitoring",
      "Outreach Campaign Queues",
      "Webhook & API Integrations",
      "Safety Scoped Automation",
    ],
    image: "/projects/stockroom/cover.jpg",
  },
  {
    number: "06 /",
    icon: Server,
    title: "Full-Stack API & Cloud Infrastructure",
    short: "APIs & cloud",
    description:
      "Secure backend architecture, REST API design, edge caching, and automated Vercel deployment pipelines for maximum uptime.",
    features: [
      "RESTful API Engineering",
      "Edge Middleware & Caching",
      "Database Schema Design",
      "Vercel Production Deployments",
    ],
    image: "/projects/droplink/cover.jpg",
  },
];

export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];
  const Icon = service.icon;
  const section = useRef<HTMLElement>(null);

  // "/services#service-3" opens the third service; cards on the home page link here this way.
  useEffect(() => {
    function open() {
      const n = Number(window.location.hash.match(/^#service-(\d)$/)?.[1]);
      if (!n || n > SERVICES.length) return;
      setActive(n - 1);
      section.current?.scrollIntoView();
    }
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <section ref={section} className="relative scroll-mt-4 border-b border-white/5 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">
            Detailed Capabilities
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Six specialized disciplines. Verified execution.
          </Words></h2>
          <span className="mt-6 block h-1 w-14 rounded-full bg-accent" />
        </Reveal>

        <ChipStrip
          label="Choose a service"
          className="mt-10 md:mt-12"
          active={active}
          onPick={setActive}
          items={SERVICES.map(({ title, icon: TabIcon, short }) => ({
            key: title,
            content: (
              <>
                <TabIcon aria-hidden className="h-4 w-4" />
                {short}
              </>
            ),
          }))}
        />

        <div className="relative mt-8 min-h-[460px] md:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={service.title}
              initial={{ opacity: 0, rotateY: 24, x: 70 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -18, x: -50, transition: { duration: 0.22 } }}
              style={{ transformPerspective: 1300 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10">
                <Drift>
                  <PhotoFrame src={service.image} alt={service.title} />
                </Drift>
                <div className="absolute bottom-4 left-4 right-4 flex w-fit items-center gap-3 rounded-xl border border-white/10 bg-black/70 px-4 py-2.5 backdrop-blur-md">
                  <span className="whitespace-nowrap font-mono text-xs font-bold text-accent">{service.number}</span>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/20 text-accent">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-white">{service.title}</span>
                </div>
              </div>

              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent sm:text-sm">
                  {service.number} Discipline
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {service.description}
                </p>
                <Stagger as="ul" className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </Stagger>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-gradient px-7 max-sm:w-full text-sm font-semibold text-white"
                >
                  Request Consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
