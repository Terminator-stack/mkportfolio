"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../heroes/PageHero";
import { PortfolioVisual } from "../heroes/HeroVisuals";
import { PROJECTS } from "@/data/projects";

export function PortfolioHero() {
  return (
    <PageHero
      eyebrow="My Portfolio"
      title={<>Real products, <span className="text-accent-gradient">built to be used</span>.</>}
      description={<>SaaS platforms, desktop software, storefronts and browser tools I&apos;ve designed and built — most of them live, so you can open them and try them yourself.</>}
      stats={[{ value: `${PROJECTS.length}`, label: "Projects" }, { value: `${PROJECTS.filter((p) => p.liveUrl).length}`, label: "Live demos" }, { value: "2024", label: "Building since" }]}
      visual={<PortfolioVisual />}
    >
      <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
        Browse Projects <ArrowRight className="h-4 w-4" />
      </a>
      <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10">
        Start a Project
      </Link>
    </PageHero>
  );
}
