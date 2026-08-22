import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understanding your goals, users, and constraints before writing a single line of code.",
  },
  {
    number: "02",
    title: "Research",
    description:
      "Analyzing competitors, technical requirements, and the best-fit architecture for your product.",
  },
  {
    number: "03",
    title: "Strategy",
    description:
      "Defining scope, timeline, tech stack, and success metrics so everyone starts aligned.",
  },
  {
    number: "04",
    title: "Wireframing",
    description:
      "Structuring layouts and user flows to validate the experience before visual design begins.",
  },
  {
    number: "05",
    title: "UI Design",
    description:
      "Designing a premium, on-brand interface with a clear visual hierarchy and interaction model.",
  },
  {
    number: "06",
    title: "Frontend Development",
    description:
      "Building pixel-perfect, responsive interfaces with clean, reusable, well-typed components.",
  },
  {
    number: "07",
    title: "Backend Development",
    description:
      "Engineering secure APIs, authentication, and database architecture built to scale.",
  },
  {
    number: "08",
    title: "AI Integration",
    description:
      "Adding intelligent features — chatbots, automation, or AI-powered tooling — where they add real value.",
  },
  {
    number: "09",
    title: "Testing",
    description:
      "Rigorous functional, performance, and cross-device testing before anything reaches production.",
  },
  {
    number: "10",
    title: "Optimization",
    description:
      "Tuning performance, SEO, and accessibility until every metric hits a premium standard.",
  },
  {
    number: "11",
    title: "Deployment",
    description:
      "Shipping to production with proper CI/CD, monitoring, and zero-downtime deployment practices.",
  },
  {
    number: "12",
    title: "Long-Term Support",
    description:
      "Staying on as your technical partner — for bug fixes, new features, and ongoing optimization.",
  },
];

export function Process() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            How I Work
          </p>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            My process, from brief to launch.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const isRowEnd = (i + 1) % 4 === 0;
            return (
              <Reveal key={step.number} delay={0.04 * i}>
                <div className="relative h-full rounded-2xl border border-white/10 bg-surface-2 p-8">
                  <span className="text-5xl font-extrabold text-white/10">
                    {step.number}
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted">{step.description}</p>
                  {!isRowEnd && i < STEPS.length - 1 && (
                    <div className="absolute right-0 top-1/2 hidden h-px w-6 -translate-y-1/2 translate-x-full bg-gradient-to-r from-white/20 to-transparent lg:block" />
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
