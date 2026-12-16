"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Reveal, StandUp, Stagger, Words } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import { BrowserFrame, PhoneFrame } from "./DeviceFrames";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";

export function Projects() {
  const featured = FEATURED_PROJECTS;

  return (
    <section id="projects" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">
              Flagship Products
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
              Real software that <span className="text-accent-gradient">delivers product impact</span>
            </Words></h2>
            <p className="mt-6 text-base text-muted sm:text-lg">
              Real products you can open right now — a lead-generation SaaS, a Minecraft launcher, a peer-to-peer sharing app and an inventory manager.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="shrink-0">
            <MagneticButton
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View All {PROJECTS.length} Projects <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </Reveal>
        </div>

        {/* Each card holds its place while the next one slides over it. */}
        <div className="mt-12 flex flex-col gap-8 md:mt-16">
          {featured.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <div key={project.slug} className="deck-card" style={{ "--i": i } as CSSProperties}>
              <Reveal>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  className={`group card-hover-glow flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface-2 shadow-[0_-18px_50px_-18px_rgba(0,0,0,0.9)] transition-shadow lg:flex-row ${
                    reversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-gradient-to-br ${project.tint} via-black to-black p-5 sm:p-10 lg:w-[56%]`}
                  >
                    <div aria-hidden className="absolute inset-0 noise-grid opacity-30" />
                    <span
                      aria-hidden
                      className="absolute right-5 top-3 select-none font-display text-7xl font-extrabold text-white/[0.06]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <StandUp className="relative" turn={reversed ? -10 : 10}>
                      <BrowserFrame
                        src={project.cover!}
                        fullPage={project.fullPage}
                        alt={`${project.title} — ${project.subtitle}`}
                        url={project.displayUrl}
                        sizes="(min-width: 1024px) 640px, 100vw"
                      />
                      {project.mobile && (
                        <PhoneFrame
                          src={project.mobile}
                          alt={`${project.title} on mobile`}
                          className={`absolute -bottom-6 hidden w-[22%] transition-transform duration-500 group-hover:-translate-y-2 sm:block ${
                            reversed ? "-left-3" : "-right-3"
                          }`}
                        />
                      )}
                    </StandUp>
                  </div>

                  <div className="flex w-full flex-col justify-center p-6 lg:w-[44%] sm:p-10">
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
                    <p className="mt-3 text-sm leading-relaxed text-muted max-sm:line-clamp-3 sm:text-base">
                      {project.solution}
                    </p>
                    <Stagger className="mt-5 flex flex-wrap gap-2 max-sm:hidden">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </Stagger>
                    <div className="mt-5 flex gap-2.5 sm:mt-7 sm:gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent-gradient px-5 max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 text-sm font-semibold text-white"
                        >
                          Live Product <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        Case Study <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
