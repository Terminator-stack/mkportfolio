import { Reveal, Stagger, Words } from "./Reveal";
import { Counter } from "./Counter";
import { PROJECTS } from "@/data/projects";

const STATS = [
  { value: PROJECTS.length, suffix: "", label: "Products shipped" },
  { value: PROJECTS.filter((p) => p.liveUrl).length, suffix: "", label: "Live demos to try" },
  { value: 3, suffix: "", label: "Web, mobile & desktop" },
  { value: 15, suffix: "+", label: "Tools in the stack" },
];

export function StatsValue() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-3xl text-center mx-auto">
          <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
            <span aria-hidden className="h-px w-8 bg-accent" />
            In numbers
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl"><Words>
            Software that&apos;s fast, solid{" "}
            <span className="text-accent-gradient">
              and live today.
            </span>
          </Words></h2>
          <p className="mt-6 text-base text-muted sm:text-lg">
            Every number below is something you can open and try. One person designs it, builds it and ships it, so nothing gets lost between teams.
          </p>
        </Reveal>

          <Stagger className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-surface-2 px-6 py-8 text-center"
              >
                <div className="font-display text-4xl font-medium tracking-tight text-white sm:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
                  {stat.label}
                </div>
              </div>
            ))}
          </Stagger>
      </div>
    </section>
  );
}
