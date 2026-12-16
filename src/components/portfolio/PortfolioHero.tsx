"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { PageHero } from "../heroes/PageHero";
import { PortfolioVisual } from "../heroes/HeroVisuals";
import { DeskView } from "../three/DeskView";
import { useWebGL } from "../three/hooks";
import { PROJECTS } from "@/data/projects";

const SHOWN = PROJECTS.filter((p) => p.cover);
const COVERS = SHOWN.map((p) => p.cover!);
const arrow = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-accent hover:text-accent";

export function PortfolioHero() {
  const webgl = useWebGL();
  const [index, setIndex] = useState(0);
  const project = SHOWN[index];
  const go = (by: number) => setIndex((i) => (i + by + SHOWN.length) % SHOWN.length);

  return (
    <PageHero
      eyebrow="Selected work"
      title={<>Real products, <span className="text-accent-gradient">built to be used.</span></>}
      description={<>SaaS platforms, desktop software, storefronts and browser tools I&apos;ve designed and built — most of them live, so you can open them and try them yourself.</>}
      stats={[{ value: `${PROJECTS.length}`, label: "Projects" }, { value: `${PROJECTS.filter((p) => p.liveUrl).length}`, label: "Live demos" }, { value: "2024", label: "Building since" }]}
      visual={webgl ? undefined : <PortfolioVisual />}
      scene={webgl && (
        <div className="max-xl:relative max-xl:pb-24">
          <DeskView scene={{ set: "portfolio", covers: COVERS, index }} photo={`work-${project.slug}`} label={`A laptop on a desk showing ${project.title}`} />
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/55 p-2.5 pl-4 backdrop-blur-xl max-sm:left-6 md:right-10">
            <p aria-live="polite" className="mr-2 text-sm font-semibold text-white max-sm:flex-1">
              <Link href={`/portfolio/${project.slug}`} className="transition-colors hover:text-accent">
                {project.title}
              </Link>
              <span className="block text-[11px] font-normal text-muted">{project.category}</span>
            </p>
            <button type="button" onClick={() => go(-1)} aria-label="Previous project" className={arrow}>
              <ArrowLeft aria-hidden className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next project" className={arrow}>
              <ArrowRight aria-hidden className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    >
      <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
        Browse projects <ArrowRight className="h-4 w-4" />
      </a>
      <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.07]">
        Start a project
      </Link>
    </PageHero>
  );
}
