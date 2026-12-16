"use client";

import { BrainCircuit, Cpu, Gamepad2, Wrench, Zap, Server, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal, Words } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import { TiltCard } from "./TiltCard";

const SERVICES = [
  {
    number: "01 /",
    icon: BrainCircuit,
    title: "AI & Intelligent Systems",
    description:
      "Custom AI agents, LLM orchestration (OpenRouter), lead intent discovery, and multi-marketplace product intelligence systems.",
    highlight: "INSTALeadFlow & ProductHunt AI Engine",
  },
  {
    number: "02 /",
    icon: Cpu,
    title: "SaaS & Web Product Engineering",
    description:
      "Full-stack web applications, ATS career builders, responsive dashboards, and conversion-focused SaaS digital products.",
    highlight: "CV Craft & SaaS Web Apps",
  },
  {
    number: "03 /",
    icon: Gamepad2,
    title: "Gaming & Desktop Software",
    description:
      "Custom game launchers, Minecraft client utilities, modpack installation managers, and desktop software solutions.",
    highlight: "Swordy's Launcher",
  },
  {
    number: "04 /",
    icon: Wrench,
    title: "Developer Tools & Web Utilities",
    description:
      "High-performance browser tools, file conversion utilities, privacy-first local processing engines, and API interfaces.",
    highlight: "Fiile-X",
  },
  {
    number: "05 /",
    icon: Zap,
    title: "Lead Generation & Automation",
    description:
      "Social signal scraping, intent-based outreach automation, campaign queuing engines, and webhook integrations.",
    highlight: "Automated Workflows",
  },
  {
    number: "06 /",
    icon: Server,
    title: "Full-Stack & API Architecture",
    description:
      "Scalable Next.js App Router applications, RESTful APIs, database design, and optimized edge deployments on Vercel.",
    highlight: "Production Infrastructure",
  },
];

export function Services() {
  return (
    <section id="services" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">
            Core Capabilities
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Technical services backed by real products.
          </Words></h2>
        </Reveal>

        <div className="swipe-row mt-12 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={0.09 * (i % 3)} from="flip" className="h-full">
                <TiltCard className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-surface-2 p-7 transition-colors hover:border-accent/40 sm:p-8">
                  <div
                    aria-hidden
                    className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/15"
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold tracking-wider text-accent">
                        {service.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white transition-colors group-hover:border-accent group-hover:text-accent">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-white/10 pt-4 flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-accent/80">
                      {service.highlight}
                    </span>
                    {/* Stretched over the card, so a tap anywhere opens this service. */}
                    <Link
                      href={`/services#service-${i + 1}`}
                      aria-label={`Explore ${service.title}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-white transition-colors group-hover:text-accent after:absolute after:inset-0 after:z-10 after:content-['']"
                    >
                      Explore <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex justify-center">
            <MagneticButton
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View Full Services Specification <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
