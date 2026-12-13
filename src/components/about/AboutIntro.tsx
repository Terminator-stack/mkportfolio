import { Download, ArrowRight, Code2, Monitor, Gamepad2, MapPin } from "lucide-react";
import { Drift, Reveal, Stagger, Words } from "../Reveal";
import { MagneticButton } from "../MagneticButton";
import { PhotoFrame } from "../PhotoFrame";
import { SITE } from "@/lib/site";

export function AboutIntro() {
  return (
    <section className="relative border-b border-white/5 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-2 lg:items-center lg:px-16 lg:gap-20">
        <Reveal from="left">
          <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            <Drift><PhotoFrame src="/images/about-portrait.jpg" alt="Mirsub Khan, Software Engineer & AI Developer" /></Drift>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/70 px-4 py-2.5 backdrop-blur-md">
              <span className="flex items-center gap-2 text-xs font-semibold text-white">
                <MapPin className="h-3.5 w-3.5 text-accent" /> {SITE.location}
              </span>
              <span className="text-[10px] font-mono font-bold text-accent uppercase">
                Aptech ADSE
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} from="right">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            About Me
          </p>
          <h2 className="font-display mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Technology enthusiast building modern software.
          </Words></h2>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            Motivated and passionate technology enthusiast currently pursuing ADSE (Advanced Diploma in Software Engineering) from Aptech while continuing Intermediate studies. Skilled in web development, AI content creation, graphic design, and modern AI-assisted vibe coding. Dedicated to continuous learning and building innovative digital solutions.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted/80 sm:text-base">
            I specialize in combining creativity, technology, and AI tools to craft high-impact digital applications — from AI lead discovery systems (INSTALeadFlow) and multi-marketplace research engines (ProductHunt AI Engine) to game launchers (Swordy&apos;s Launcher), ATS resume engines (CV Craft), and web utilities (Fiile-X).
          </p>

          <div className="mt-6">
            <span className="text-xs font-bold uppercase tracking-wider text-white">Hobbies &amp; Interests:</span>
            <Stagger className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-muted">
                <Code2 className="h-3.5 w-3.5 text-accent" /> Programming
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-muted">
                <Monitor className="h-3.5 w-3.5 text-accent" /> Computer Usage
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-muted">
                <Gamepad2 className="h-3.5 w-3.5 text-accent" /> Gaming
              </span>
            </Stagger>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white"
            >
              Contact Me <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Mirsub_Khan_CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Download CV <Download className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
