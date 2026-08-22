"use client";

import { motion } from "framer-motion";
import { Reveal } from "../Reveal";
import { TiltCard } from "../TiltCard";

const SKILLS = [
  { value: 96, label: "Full Stack Development" },
  { value: 92, label: "Backend & API Architecture" },
  { value: 90, label: "AI Development & Automation" },
  { value: 94, label: "Frontend Engineering & UI/UX" },
];

const RADIUS = 45;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function Ring({ value }: { value: number }) {
  return (
    <div className="relative h-28 w-28">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          className="text-white/10"
        />
        <motion.circle
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          className="text-accent"
          strokeDasharray={CIRCUMFERENCE}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          whileInView={{
            strokeDashoffset: CIRCUMFERENCE * (1 - value / 100),
          }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xl font-extrabold text-white">
        {value}%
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
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            What I bring to every project.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.label} delay={0.08 * i}>
              <TiltCard className="flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-surface-2 p-6 text-center sm:p-8">
                <Ring value={skill.value} />
                <p className="text-sm text-muted sm:text-base">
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
