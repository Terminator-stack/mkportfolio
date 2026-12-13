"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, ExternalLink } from "lucide-react";
import { Reveal, Stagger } from "../Reveal";
import { MagneticButton } from "../MagneticButton";
import { ProjectPoster } from "../ProjectPoster";
import { TiltCard } from "../TiltCard";
import Image from "next/image";
import { FILTERS, PROJECTS } from "@/data/projects";

const ACTIVE_FILTERS = FILTERS.filter(
  (f) => f === "All" || PROJECTS.some((p) => p.category === f),
);

export function ProjectGrid() {
  const [filter, setFilter] = useState<string>("All");
  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
          <Stagger className="flex flex-wrap gap-3">
            {ACTIVE_FILTERS.map((f) => {
              const isActive = f === filter;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-accent bg-accent-gradient text-white"
                      : "border-white/10 bg-surface-2 text-muted hover:border-white/20 hover:text-white"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </Stagger>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.92, rotateX: -32, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                style={{ transformPerspective: 1100 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.75, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1], layout: { duration: 0.45 } }}
              >
                <TiltCard className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-surface-2">
                  <div>
                    <div
                      className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.tint} to-black`}
                    >
                      <div aria-hidden className="absolute inset-0 noise-grid opacity-30" />
                      {project.cover ? (
                        <div className="absolute inset-x-5 top-5 bottom-0 overflow-hidden rounded-t-lg border border-b-0 border-white/15 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                          <Image
                            src={project.cover}
                            alt={`${project.title} screenshot`}
                            fill
                            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                        </div>
                      ) : (
                        <ProjectPoster title={project.title} />
                      )}
                      <span className="absolute left-3 top-3 z-10 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold text-white">{project.title}</h3>
                        <span className="mt-1 text-xs font-mono text-muted">{project.year}</span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-white/50">{project.subtitle}</p>
                      <p className="mt-3 text-sm text-muted line-clamp-3 leading-relaxed">
                        {project.solution}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-white transition-colors"
                      >
                        Live Product <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-muted font-mono">Private build</span>
                    )}
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors group-hover:text-accent"
                    >
                      Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-16 flex justify-center">
            <MagneticButton
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Start A Project <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
