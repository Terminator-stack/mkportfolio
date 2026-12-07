import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { Counter } from "@/components/Counter";
import { MagneticButton } from "@/components/MagneticButton";
import { BrowserFrame, PhoneFrame } from "@/components/DeviceFrames";
import Image from "next/image";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study`,
    description: project.solution,
    openGraph: project.cover
      ? { images: [{ url: project.cover, width: 1600, height: 1000, alt: project.title }] }
      : undefined,
  };
}

function parseResultValue(value: string) {
  const match = value.match(/^([+-]?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, sign, number, suffix] = match;
  return { prefix: sign, number: parseFloat(number), suffix };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <section className="relative overflow-hidden border-b border-white/5 noise-grid">
          <div
            className={`relative flex min-h-[70vh] flex-col justify-end bg-gradient-to-br ${project.tint} to-black px-6 pb-16 pt-32 md:px-10 lg:px-16`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
            <div className="relative z-10 mx-auto w-full max-w-7xl">
              <Reveal>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Portfolio
                </Link>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  {project.category} — {project.year}
                </p>
                <h1 className="font-display text-balance mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {project.title}
                </h1>
                <p className="mt-4 max-w-xl text-base text-muted sm:text-lg">
                  {project.subtitle} · Role: {project.role}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-white backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white"
                    >
                      Visit Live Product ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
                    >
                      View Code on GitHub ↗
                    </a>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {project.cover && (
          <section className="relative border-b border-white/5 pb-20 md:pb-28">
            <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16">
              <Reveal>
                <div className="group relative -mt-10 md:-mt-16">
                  <div
                    aria-hidden
                    className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_40%,color-mix(in_srgb,var(--accent-glow)_22%,transparent),transparent)] blur-2xl"
                  />
                  <BrowserFrame
                    src={project.cover}
                    fullPage={project.fullPage}
                    alt={`${project.title} — ${project.subtitle}`}
                    url={project.displayUrl}
                    priority
                    sizes="(min-width: 1152px) 1100px, 100vw"
                    className="relative"
                  />
                  {project.mobile && (
                    <PhoneFrame
                      src={project.mobile}
                      alt={`${project.title} on mobile`}
                      sizes="220px"
                      className="absolute -bottom-10 -right-2 hidden w-[19%] sm:block md:-right-10"
                    />
                  )}
                </div>
                {project.fullPage && (
                  <p className="mt-6 hidden text-center text-xs text-muted md:block">
                    Hover the preview to scroll through the full page.
                  </p>
                )}
              </Reveal>
            </div>
          </section>
        )}

        <section className="relative border-b border-white/5 py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-2 lg:px-16 lg:gap-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                The Problem
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {project.problem}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                The Solution
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {project.solution}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="relative border-b border-white/5 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                The Process
              </p>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                How it came together.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {project.process.map((step, i) => (
                <Reveal key={step} delay={0.06 * i}>
                  <div className="flex gap-4 rounded-2xl border border-white/10 bg-surface-2 p-6">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-gradient text-xs font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-muted sm:text-base">
                      {step}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-b border-white/5 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Technology
              </p>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Built with the right tools for the job.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap gap-3">
                {project.technology.map((tech) => (
                  <span
                    key={tech}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-surface-2 px-4 py-2 text-sm text-white"
                  >
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {project.architecture && project.architecture.length > 0 && (
          <section className="relative border-b border-white/5 py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
              <Reveal className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  System Architecture
                </p>
                <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Engineering &amp; System Layout
                </h2>
              </Reveal>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {project.architecture.map((item, idx) => (
                  <Reveal key={item} delay={0.06 * idx}>
                    <div className="rounded-2xl border border-white/10 bg-surface-2 p-6">
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-accent">
                        Layer {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-3 text-sm font-medium text-white leading-relaxed">
                        {item}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="relative border-b border-white/5 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                The Results
              </p>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Measurable impact.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {project.results.map((result, i) => {
                const parsed = parseResultValue(result.value);
                return (
                  <Reveal key={result.label} delay={0.08 * i}>
                    <TiltCard className="rounded-2xl border border-white/10 bg-surface-2 px-6 py-10 text-center">
                      <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                        {parsed ? (
                          <>
                            {parsed.prefix}
                            <Counter value={parsed.number} suffix={parsed.suffix} />
                          </>
                        ) : (
                          result.value
                        )}
                      </div>
                      <div className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-muted">
                        {result.label}
                      </div>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative border-b border-white/5 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Gallery
              </p>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                A closer look.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((image, i) => (
                <Reveal key={image.alt} delay={0.06 * i}>
                  <div
                    className={`group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.tint} to-black`}
                  >
                    <div aria-hidden className="absolute inset-0 noise-grid opacity-30" />
                    {image.src ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className={`transition-transform duration-700 group-hover:scale-[1.04] ${
                          image.src.includes("mobile") ? "object-contain p-4" : "object-cover object-top"
                        }`}
                      />
                    ) : (
                      <span className="relative px-6 text-center text-xs text-white/60">{image.alt}</span>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-28">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center md:px-10 lg:px-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Next Project
              </p>
              <Link
                href={`/portfolio/${next.slug}`}
                className="font-display mt-4 block text-balance text-3xl font-extrabold tracking-tight text-white transition-colors hover:text-accent sm:text-4xl md:text-5xl"
              >
                {next.title}
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <MagneticButton
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white"
              >
                Start A Similar Project <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
