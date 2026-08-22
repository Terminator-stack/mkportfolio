"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink, Bot, Sparkles, Gamepad2, FileText } from "lucide-react";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import { getProjectBySlug } from "@/data/projects";

const FEATURED_SLUGS = [
  { slug: "instaleadflow", icon: Bot },
  { slug: "producthunt-ai-engine", icon: Sparkles },
  { slug: "swordyslauncher", icon: Gamepad2 },
  { slug: "cv-craft", icon: FileText },
] as const;

export function Projects() {
  const featured = FEATURED_SLUGS.map(({ slug, icon }) => {
    const proj = getProjectBySlug(slug);
    return {
      project: proj!,
      icon,
    };
  }).filter((item) => item.project !== undefined);

  return (
    <section id="projects" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Flagship Products
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              Real software that <span className="text-accent-gradient">delivers product impact</span>
            </h2>
            <p className="mt-6 text-base text-muted sm:text-lg">
              Inspected and verified live products — from AI lead generation platforms and marketplace engines to custom game software and developer utilities.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <MagneticButton
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View All Projects <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-8">
          {featured.map(({ project, icon: Icon }, i) => {
            const reversed = i % 2 === 1;
            return (
              <Reveal key={project.slug} delay={0.08 * i}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface-2 lg:flex-row ${
                    reversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="relative w-full overflow-hidden lg:w-1/2">
                    <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-2.5">
                      <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      </div>
                      <span className="text-xs text-muted font-mono">{project.liveUrl || "github.com/Terminator-stack"}</span>
                    </div>
                    <div
                      className={`relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br ${project.tint} via-black to-black`}
                    >
                      <div aria-hidden className="absolute inset-0 noise-grid opacity-30" />
                      <span
                        aria-hidden
                        className="absolute right-4 top-2 select-none text-7xl font-extrabold text-white/5"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.4 }}
                        className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-black/60 text-accent backdrop-blur-md"
                      >
                        <Icon className="h-9 w-9" />
                      </motion.div>
                    </div>
                  </div>

                  <div className="flex w-full flex-col justify-center p-8 lg:w-1/2 sm:p-10">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {project.category}
                      </p>
                      <span className="text-xs font-mono text-muted">{project.year}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-white/60">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-muted sm:text-base leading-relaxed">
                      {project.solution}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-2.5 text-sm font-semibold text-white"
                        >
                          Live Product <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        Case Study <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
