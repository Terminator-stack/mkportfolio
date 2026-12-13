"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Layers, PenTool, Server } from "lucide-react";
import { Reveal, Words } from "../Reveal";
import { TiltCard } from "../TiltCard";

const SKILLS = [
  { icon: Layers, label: "Full Stack Development" },
  { icon: Server, label: "Backend & API Architecture" },
  { icon: BrainCircuit, label: "AI Development & Automation" },
  { icon: PenTool, label: "Frontend Engineering & UI/UX" },
];

const RADIUS = 41;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Instrument-style dial: a ring of ticks that turns slowly around a fine line that draws itself. */
function Ring({ icon: Icon }: { icon: typeof Layers }) {
  return (
    <div className="relative h-32 w-32">
      <svg viewBox="0 0 100 100" aria-hidden className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="0.5 2.516" className="dial-turn origin-center text-white/30" />
        <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="currentColor" strokeWidth="1" className="text-white/10" />
        <motion.circle
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="text-accent-light"
          strokeDasharray={CIRCUMFERENCE}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          whileInView={{ strokeDashoffset: CIRCUMFERENCE * 0.28 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-[19%] flex items-center justify-center rounded-full border border-white/10 bg-gradient-to-b from-white/10 to-black/40 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_12px_24px_-10px_rgba(0,0,0,0.9)]">
        <Icon className="h-7 w-7" />
      </div>
    </div>
  );
}

export function SkillRings() {
  return (
    <section className="relative border-b border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            My Expertise
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            What I bring to every project.
          </Words></h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.label} delay={0.1 * i} from="zoom" className="h-full">
              <TiltCard className="flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-surface-2 p-6 text-center sm:p-8">
                <Ring icon={skill.icon} />
                <p className="text-sm font-semibold text-white sm:text-base">
                  {skill.label}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
