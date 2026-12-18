"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { ChipStrip } from "../ChipStrip";
import { ProjectPoster } from "../ProjectPoster";
import { TiltCard } from "../TiltCard";
import Image from "next/image";
import { FILTERS, PROJECTS } from "@/data/projects";

const ACTIVE_FILTERS = FILTERS.filter(
  (f) => f === "All" || PROJECTS.some((p) => p.category === f),
);

export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative scroll-mt-16 py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <ChipStrip
          label="Filter projects"
          active={ACTIVE_FILTERS.indexOf(filter)}
          onPick={(i) => setFilter(ACTIVE_FILTERS[i])}
          items={ACTIVE_FILTERS.map((f) => ({
            key: f,
            content: (
              <>
                {f}
                <span className="text-xs tabular-nums opacity-55">{f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length}</span>
              </>
            ),
          }))}
        />

        <div className="mt-8 grid gap-6 sm:gap-8 md:mt-12 sm:grid-cols-2 lg:grid-cols-3">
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
                  {/* The picture and text open the case study too. */}
                  <Link href={`/portfolio/${project.slug}`} tabIndex={-1} aria-hidden data-cursor="view" className="absolute inset-0 z-10" />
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
                            className="rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 text-xs text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-20 flex items-center justify-between border-t border-white/10 px-6 py-1.5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-20 inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent hover:text-white transition-colors"
                      >
                        Live Product <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-muted font-mono">Private build</span>
                    )}
                    <Link
                      href={`/portfolio/${project.slug}`}
                      aria-label={`${project.title} case study`}
                      className="inline-flex min-h-11 items-center gap-1 text-[13px] font-semibold text-white transition-colors group-hover:text-accent"
                    >
                      Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
