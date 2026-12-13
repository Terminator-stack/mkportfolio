import { ArrowUpRight } from "lucide-react";
import { Drift, Reveal, Words } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import { PhotoFrame } from "./PhotoFrame";

export function About() {
  return (
    <section id="about" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:px-10 lg:grid-cols-2 lg:items-center lg:px-16 lg:gap-20">
        <Reveal from="left">
          <div className="relative aspect-[3/4] w-full max-w-lg mx-auto overflow-hidden rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            <Drift><PhotoFrame src="/images/about-portrait.jpg" alt="Mirsub Khan, Software Engineer & AI Developer" /></Drift>
          </div>
        </Reveal>

        <Reveal delay={0.15} from="right">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            About Me
          </p>
          <h2 className="font-display mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Engineering premium digital products from idea to deployment.
          </Words></h2>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m Mirsub Khan — a Software Engineer &amp; Full-Stack Developer
            based in Karachi, Pakistan. I specialize in designing,
            developing, and deploying modern, high-performance
            digital products that combine clean user experiences with
            solid backend architectures — from AI intent tools and SaaS platforms to desktop launchers and web utilities.
          </p>
          <p className="mt-4 text-sm text-muted/80 sm:text-base">
            Every project runs through the full lifecycle — discovery, UI/UX,
            development, AI integration, testing, deployment, and long-term
            support — with one point of contact throughout.
          </p>
          <div className="mt-10">
            <MagneticButton
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white"
            >
              More About Me <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
