"use client";

import { ArrowRight } from "lucide-react";
import { PageHero } from "../heroes/PageHero";
import { ContactVisual } from "../heroes/HeroVisuals";
import { DeskView } from "../three/DeskView";
import { useWebGL } from "../three/hooks";
import { SITE } from "@/lib/site";

export function ContactHero() {
  const webgl = useWebGL();
  return (
    <PageHero
      eyebrow="Contact"
      title={<>Let&apos;s build something <span className="text-accent-gradient">worth using.</span></>}
      description={<>Tell me about the web app, dashboard or tool you have in mind. You&apos;ll get a reply with a plan, a timeline and a quote, usually within a day.</>}
      visual={webgl ? undefined : <ContactVisual />}
      scene={webgl && <DeskView scene={{ set: "contact" }} label="A laptop showing a project chat, next to a clock set to Karachi time and a sealed letter" />}
    >
      <a href="#contact-form" className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white">
        Send a message <ArrowRight className="h-4 w-4" />
      </a>
      <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.07]">
        Email me
      </a>
    </PageHero>
  );
}
