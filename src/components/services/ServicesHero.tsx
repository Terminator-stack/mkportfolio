"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../heroes/PageHero";
import { ServicesVisual } from "../heroes/HeroVisuals";
import { DeskView } from "../three/DeskView";
import { useWebGL } from "../three/hooks";
import { PROJECTS } from "@/data/projects";

export function ServicesHero() {
  const webgl = useWebGL();
  return (
    <PageHero
      eyebrow="Services"
      title={<>Everything you need to <span className="text-accent-gradient">launch a product.</span></>}
      description={<>SaaS platforms, dashboards, web apps, desktop software and AI integration, built by one engineer who stays with the project from the first sprint to long-term support.</>}
      stats={[{ value: "6", label: "Core services" }, { value: "1", label: "Point of contact" }, { value: `${PROJECTS.length}`, label: "Products shipped" }]}
      visual={webgl ? undefined : <ServicesVisual />}
      scene={webgl && <DeskView scene={{ set: "services" }} label="A laptop, tablet and phone on a desk, each showing a project" />}
    >
      <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
        Start a project <ArrowRight className="h-4 w-4" />
      </Link>
      <Link href="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.07]">
        See the work
      </Link>
    </PageHero>
  );
}
