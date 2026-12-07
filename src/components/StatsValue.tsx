import { Reveal } from "./Reveal";
import { Counter } from "./Counter";
import { PROJECTS } from "@/data/projects";

const STATS = [
  { value: PROJECTS.length, suffix: "", label: "Shipped Products" },
  { value: PROJECTS.filter((p) => p.liveUrl).length, suffix: "", label: "Live Demos To Try" },
  { value: 3, suffix: "", label: "Platforms: Web, Mobile, Desktop" },
  { value: 15, suffix: "+", label: "Modern Stack Tools" },
];

export function StatsValue() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-3xl text-center mx-auto">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Product Excellence
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Software built for{" "}
            <span className="text-accent-gradient">
              speed, scalability &amp; impact
            </span>
          </h2>
          <p className="mt-6 text-base text-muted sm:text-lg">
            I blend software engineering, AI system architecture, and product thinking to craft tools that look sharp and perform under load — one point of contact, end-to-end delivery.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-surface-2 px-6 py-8 text-center"
              >
                <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
