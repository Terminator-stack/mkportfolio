import { GraduationCap, BookOpen, Award } from "lucide-react";
import { GrowLine, Reveal, Words } from "../Reveal";
import { SITE } from "@/lib/site";

const EDUCATION_ITEMS = [
  {
    icon: GraduationCap,
    title: "APTECH ADSE",
    subtitle: "Advanced Diploma in Software Engineering",
    status: "Continuing",
    place: "Aptech, Karachi",
    highlight: true,
  },
  {
    icon: BookOpen,
    title: "INTERMEDIATE (INTER)",
    subtitle: "Intermediate Studies",
    status: "Continuing",
    place: undefined,
    highlight: false,
  },
  {
    icon: Award,
    title: "MATRICULATION (SSC)",
    subtitle: "Secondary School Certificate",
    status: "Completed: 2025",
    place: undefined,
    highlight: false,
  },
];

export function Timeline() {
  return (
    <section className="relative border-b border-white/5 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">
            Education &amp; Credentials
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Academic &amp; Software Foundations
          </Words></h2>
        </Reveal>

        <div className="relative mt-12 grid gap-4 pl-6 md:gap-6 md:mt-16 md:grid-cols-3 md:pl-0 md:pt-8">
          {/* The path between the stages: down the side on phones, across the top on wider screens. */}
          <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-white/10 md:inset-x-0 md:bottom-auto md:h-px md:w-auto" />
          <GrowLine className="inset-y-0 left-0 w-px md:hidden" />
          <GrowLine axis="x" className="inset-x-0 top-0 h-px max-md:hidden" />
          {EDUCATION_ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={0.14 * i} from="flip" className="relative h-full">
                <span aria-hidden className="absolute -left-6 top-9 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-background md:-top-8 md:left-8 md:-translate-y-1/2" />
                <div className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors sm:p-8 ${
                  item.highlight
                    ? "border-accent/50 bg-surface-2 shadow-[0_0_30px_rgba(128,194,0,0.1)]"
                    : "border-white/10 bg-surface-2"
                }`}>
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/60 text-accent">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.status.includes("Continuing")
                          ? "border border-accent/40 bg-accent/10 text-accent"
                          : "border border-white/15 bg-white/5 text-white/80"
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {item.subtitle}
                    </p>
                  </div>

                  {item.place && (
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <span className="text-xs text-muted">{item.place}</span>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} from="zoom">
          <div className="mt-12 rounded-2xl border border-white/10 bg-surface-2 p-8 text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Career Objective
            </p>
            <blockquote className="mt-4 text-base italic text-white/90 sm:text-lg">
              &ldquo;{SITE.careerObjective}&rdquo;
            </blockquote>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-accent">
              &mdash; {SITE.quote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
