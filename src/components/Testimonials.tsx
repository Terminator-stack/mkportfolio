"use client";

import { ShieldCheck, Cpu, Code2, Rocket, Zap, HeartHandshake } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { TiltCard } from "./TiltCard";

const PRINCIPLES = [
  {
    icon: Cpu,
    title: "AI & Intent Engineering",
    description:
      "Integrating production LLM orchestration and lead intent scoring into web platforms to automate workflows intelligently.",
  },
  {
    icon: Code2,
    title: "Type-Safe Modern Stack",
    description:
      "Building with Next.js App Router, TypeScript, and clean modular component architectures for long-term maintainability.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Data Safety Scoping",
    description:
      "Engineered with local browser computations and strict API data scoping so user privacy is protected by default.",
  },
  {
    icon: Zap,
    title: "Sub-Second Performance",
    description:
      "Optimized asset loading, static generation, and edge delivery to hit top speed and smooth interaction scores.",
  },
  {
    icon: Rocket,
    title: "Full Product Lifecycle",
    description:
      "Handling discovery, UI design, backend development, API integration, deployment, and ongoing optimization.",
  },
  {
    icon: HeartHandshake,
    title: "Clear Direct Communication",
    description:
      "One point of contact throughout development — direct progress updates, transparent codebases, and zero guesswork.",
  },
];

export function Testimonials() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Engineering Standard
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Core principles built into every product.
          </Words></h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={0.09 * (i % 3)} from="zoom" className="h-full">
                <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-surface-2 p-7">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/60 text-accent border border-white/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {p.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
