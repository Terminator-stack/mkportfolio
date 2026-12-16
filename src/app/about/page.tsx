import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutIntro } from "@/components/about/AboutIntro";
import { Timeline } from "@/components/about/Timeline";
import { SkillRings } from "@/components/about/SkillRings";
import { ToolStack } from "@/components/ToolStack";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mirsub Khan — Software Engineer & AI Developer based in Karachi, Pakistan, building scalable web apps, SaaS platforms, custom software, and AI-powered tools.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <AboutHero />
        <AboutIntro />
        <Timeline />
        <SkillRings />
        <ToolStack />
        <CallToAction title="Want to work together?" text="Tell me what you want to build. I will reply with a plan, a timeline and a quote." second={{ href: "/portfolio", label: "See my work" }} />
      </main>
      <Footer />
    </>
  );
}
