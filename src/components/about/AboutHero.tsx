"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../heroes/PageHero";
import { AboutVisual } from "../heroes/HeroVisuals";
import { PROJECTS } from "@/data/projects";
import { DeskView } from "../three/DeskView";
import { useWebGL } from "../three/hooks";

export function AboutHero() {
  const webgl = useWebGL();
  return (
    <PageHero
      eyebrow="About"
      title={<>A developer who ships <span className="text-accent-gradient">real products.</span></>}
      description={<>Full-stack developer based in Karachi. I take products from first sketch to deployment: SaaS platforms, browser tools, desktop software and AI features.</>}
      stats={[{ value: `${PROJECTS.length}`, label: "Products" }, { value: "3", label: "Platforms" }, { value: "15+", label: "Tools" }]}
      visual={webgl ? undefined : <AboutVisual />}
      scene={webgl && <DeskView scene={{ set: "about" }} label="A framed MK monogram on a desk with headphones, a notebook and a plant" />}
    >
      <Link href="/portfolio" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
        View my work <ArrowRight className="h-4 w-4" />
      </Link>
      <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.07]">
        Download CV
      </a>
    </PageHero>
  );
}
