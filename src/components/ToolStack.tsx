"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiVercel,
  SiClaude,
} from "react-icons/si";
import { Code2, Bot, Sparkles, Monitor, Palette, FileCode } from "lucide-react";
import { Reveal, Words } from "./Reveal";
import { SceneMount } from "./three/SceneMount";
import { WideStill } from "./three/Still";
import type { Tool } from "./three/KeyboardScene";

const KeyboardScene = dynamic(() => import("./three/KeyboardScene"), { ssr: false });

const TOOLS = [
  { name: "HTML5", icon: FileCode, color: "#E34F26" },
  { name: "CSS3", icon: Palette, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Vibe Coding (AI)", icon: Sparkles, color: "#80C200" },
  { name: "AI Content Creation", icon: Bot, color: "#9CE61A" },
  { name: "Graphic Design (Canva)", icon: Palette, color: "#00C4CC" },
  { name: "Computer Operations", icon: Monitor, color: "#38BDF8" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Framer Motion", icon: SiFramer, color: "#FFFFFF" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
  { name: "VS Code", icon: Code2, color: "#007ACC" },
  { name: "Claude AI", icon: SiClaude, color: "#D97757" },
];

/** Every tool as a key on a 3D keyboard; the card grid shows while it loads and without WebGL. */
export function ToolStack() {
  const grid = useRef<HTMLDivElement>(null);
  const [tools, setTools] = useState<Tool[]>();
  const [active, setActive] = useState<number | null>(null);

  // The key legends are drawn from the same icons as the cards.
  useEffect(() => {
    const icons = grid.current?.querySelectorAll("svg");
    if (icons) setTools(TOOLS.map((t, i) => ({ name: t.name, color: t.color, svg: new XMLSerializer().serializeToString(icons[i]) })));
  }, []);

  return (
    <section className="relative border-t border-white/5 pt-24 pb-6 md:pt-32 md:pb-8">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">
            My Toolkit &amp; Skills
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Technologies &amp; Capabilities
          </Words></h2>
        </Reveal>
      </div>
      <SceneMount
        className="mt-6 h-[46rem] overflow-hidden sm:h-[52rem] md:h-[34rem] lg:h-[42rem]"
        canvasClassName="inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_84%,transparent)]"
        label={`A keyboard with one key per tool: ${TOOLS.map((t) => t.name).join(", ")}`}
        fallback={
          <>
          <div className="hidden h-[42rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_84%,transparent)] lite-wide:block"><WideStill name="keyboard" /></div>
          <div className="mx-auto max-w-7xl px-6 pt-10 md:px-10 lg:px-16 lite-wide:hidden">
          <div ref={grid} className="grid grid-cols-3 gap-2.5 md:grid-cols-6 sm:gap-5">
            {TOOLS.map((tool, i) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.025 }}
                  whileHover={{ y: -5 }}
                  className="group flex flex-col items-center gap-2.5 rounded-2xl border border-white/10 bg-surface-2 px-2 py-4 sm:gap-3 sm:px-4 sm:py-6 text-center shadow-[0_16px_35px_-20px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-accent/40"
                >
                  <span
                    className="flex h-12 w-12 items-center sm:h-14 sm:w-14 justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `radial-gradient(circle at 50% 35%, ${tool.color}2e 0%, rgba(0,0,0,0.35) 78%)`,
                    }}
                  >
                    <Icon
                      className="h-6 w-6 sm:h-7 sm:w-7"
                      style={{ color: tool.color }}
                    />
                  </span>
                  <span className="text-xs font-medium leading-tight text-white/70 transition-colors group-hover:text-white">
                    {tool.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
          </div>
          </>
        }
      >
        {(state) => tools && <KeyboardScene {...state} tools={tools} onActive={setActive} />}
      </SceneMount>
      <p aria-hidden className="pointer-events-none -mt-6 h-7 text-center font-display text-lg font-bold text-white">
        {active !== null && TOOLS[active].name}
      </p>
    </section>
  );
}
