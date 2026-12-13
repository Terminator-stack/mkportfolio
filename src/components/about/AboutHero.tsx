"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../heroes/PageHero";
import { AboutVisual } from "../heroes/HeroVisuals";
import { PROJECTS } from "@/data/projects";
import { DeskView } from "../three/DeskView";
import { useWebGL } from "../three/hooks";
import { SITE } from "@/lib/site";

export function AboutHero() {
  const webgl = useWebGL();
  return (
    <PageHero
      eyebrow="About Me"
      title={<>A developer who <span className="text-accent-gradient">ships real products</span>.</>}
      description={<>I&apos;m {SITE.name} — a software engineer &amp; full-stack developer from Karachi building SaaS platforms, browser tools, desktop software and AI-powered products, from first sketch to deployment.</>}
      stats={[{ value: `${PROJECTS.length}`, label: "Products" }, { value: "3", label: "Platforms" }, { value: "15+", label: "Tools" }]}
      visual={webgl ? undefined : <AboutVisual />}
      scene={webgl && <DeskView scene={{ set: "about" }} label={`A framed portrait of ${SITE.name} on a desk with headphones, a notebook and a plant`} />}
    >
      <Link href="/portfolio" className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
        View My Work <ArrowRight className="h-4 w-4" />
      </Link>
      <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10">
        Download CV
      </a>
    </PageHero>
  );
}
