import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Layers,
  Lightbulb,
  Maximize2,
  Target,
  UserRound,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GrowLine, Reveal, Stagger, Words } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { Counter } from "@/components/Counter";
import { MagneticButton } from "@/components/MagneticButton";
import { BrowserFrame, PhoneFrame } from "@/components/DeviceFrames";
import { ZoomShot } from "@/components/ZoomShot";
import { DeviceShowcase } from "@/components/three/DeviceShowcase";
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

const eyebrow = "eyebrow";
const sectionTitle =
  "font-display mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl";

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
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const gallery = project.gallery.filter((g) => g.src && g.src !== project.cover);

  const facts = [
    { icon: UserRound, label: "Role", value: project.role },
    { icon: CalendarDays, label: "Year", value: project.year },
    { icon: Layers, label: "Category", value: project.category },
    {
      icon: CheckCircle2,
      label: "Status",
      value: project.liveUrl ? "Live" : "Private build",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        {/* ------------------------------ Hero ------------------------------ */}
        <section className="relative overflow-hidden">
          {project.cover && (
            <div aria-hidden className="absolute inset-0">
              <Image
                src={project.cover}
                alt=""
                fill
                priority
                sizes="100vw"
                className="scale-110 object-cover object-top opacity-25 blur-2xl"
              />
            </div>
          )}
          <div
            aria-hidden
            className={`absolute inset-0 bg-gradient-to-br ${project.tint} to-transparent opacity-60`}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/70 via-background/80 to-background" />
          <div aria-hidden className="absolute inset-0 noise-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-32 md:px-10 md:pt-40 lg:px-16">
            {/* Entrance in CSS, so the title does not wait for the page's JavaScript. */}
            <div className="hero-rise">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 text-[13px] font-medium min-h-11 text-white/70 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All projects
              </Link>
              <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <div>
                  <p className={eyebrow}>Case Study · {String(index + 1).padStart(2, "0")}</p>
                  <h1 className="font-display mt-4 text-balance text-5xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                    {project.title}
                  </h1>
                  <p className="mt-5 max-w-2xl text-lg text-white/70 sm:text-xl">{project.subtitle}</p>
                  <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white"
                      >
                        Visit Live Product <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
                      >
                        View Code <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
                    >
                      Build something similar
                    </Link>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                  {facts.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="bg-black/70 p-4 backdrop-blur-xl sm:p-5">
                      <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted sm:tracking-[0.18em]">
                        <Icon className="h-3.5 w-3.5 text-accent" /> {label}
                      </dt>
                      <dd className="mt-2 text-sm font-semibold leading-snug text-white">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {project.cover && (
            <div className="relative z-10 mx-auto max-w-6xl px-6 pb-14 pt-4 md:px-10 md:pb-28 md:pt-6 lg:px-16">
              <Reveal delay={0.1}>
                <div className="group relative">
                  <div
                    aria-hidden
                    className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_50%_40%,color-mix(in_srgb,var(--accent-glow)_22%,transparent),transparent)] blur-2xl"
                  />
                  <DeviceShowcase
                    screen={project.fullPage ?? project.cover}
                    tall={Boolean(project.fullPage)}
                    mobile={project.mobile}
                    photo={`case-${project.slug}`}
                    label={`${project.title} shown on a laptop${project.mobile ? " and phone" : ""}`}
                    fallback={
                      <BrowserFrame
                        src={project.cover}
                        alt={`${project.title} — ${project.subtitle}`}
                        url={project.displayUrl}
                        priority
                        sizes="(min-width: 1152px) 1100px, 100vw"
                        className="relative"
                      />
                    }
                  />
                  <ZoomShot
                    src={project.cover}
                    alt={`${project.title} screenshot`}
                    className="relative mx-auto mt-5 hidden min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-white pocket:flex"
                  >
                    <Maximize2 aria-hidden className="h-4 w-4 text-accent" /> See the screen up close
                  </ZoomShot>
                </div>
              </Reveal>
            </div>
          )}
        </section>

        {/* -------------------------- Results strip ------------------------- */}
        <section className="relative border-y border-white/5 bg-surface/60">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-3 sm:px-6 md:px-10 lg:px-16">
            {project.results.map((result, i) => {
              const parsed = parseResultValue(result.value);
              return (
                <Reveal key={result.label} delay={0.1 * i} from="zoom">
                  <div className="px-2 py-8 text-center sm:px-6 sm:py-12">
                    <div className={`font-display whitespace-nowrap font-extrabold tracking-tight text-white sm:text-5xl ${result.value.length > 8 ? "text-[clamp(0.85rem,4.2vw,1.25rem)]" : "text-[clamp(1.1rem,5.4vw,1.5rem)]"}`}>
                      {parsed ? (
                        <>
                          {parsed.prefix}
                          <Counter value={parsed.number} suffix={parsed.suffix} />
                        </>
                      ) : (
                        result.value
                      )}
                    </div>
                    <div className="mt-2 text-balance text-[11px] font-medium uppercase leading-snug tracking-[0.08em] text-muted sm:text-xs sm:tracking-[0.18em]">
                      {result.label}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ------------------------ Challenge & Solution --------------------- */}
        <section className="relative py-16 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 md:px-10 lg:grid-cols-2 lg:px-16">
            {[
              { icon: Target, label: "The Challenge", text: project.problem },
              { icon: Lightbulb, label: "The Solution", text: project.solution },
            ].map(({ icon: Icon, label, text }, i) => (
              <Reveal key={label} delay={0.08 * i} from={i ? "right" : "left"} className="h-full">
                <TiltCard
                  tiltStrength={4}
                  className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-surface-2 p-7 sm:p-10"
                >
                  <span
                    aria-hidden
                    className="absolute -right-2 -top-6 select-none font-display text-[8rem] font-extrabold leading-none text-white/[0.04]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-gradient text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className={`${eyebrow} mt-6`}>{label}</p>
                  <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">{text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ------------------------------ Process ---------------------------- */}
        <section className="relative border-t border-white/5 py-16 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-16">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <p className={eyebrow}>The Process</p>
              <h2 className={sectionTitle}><Words>How it came together.</Words></h2>
              <p className="mt-5 max-w-md text-base text-muted">
                The key steps from first idea to a working product.
              </p>
            </Reveal>
            <ol className="relative border-l border-white/10 pl-8 sm:pl-10">
              <GrowLine className="-left-px inset-y-0 w-px" />
              {project.process.map((step, i) => (
                <li key={step} className="relative pb-10 last:pb-0">
                  <Reveal from="right">
                    <span className="absolute -left-[calc(2rem+15px)] flex h-[30px] w-[30px] items-center justify-center rounded-full border border-accent/40 bg-background text-[11px] font-bold text-accent-light sm:-left-[calc(2.5rem+15px)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-base leading-relaxed text-white/80 sm:text-lg">{step}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------ Tech & Architecture --------------------- */}
        <section className="relative border-t border-white/5 py-16 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <Reveal className="max-w-2xl">
              <p className={eyebrow}>Under the hood</p>
              <h2 className={sectionTitle}><Words>Built with the right tools.</Words></h2>
            </Reveal>
              <Stagger className="mt-10 flex flex-wrap gap-3">
                {project.technology.map((tech) => (
                  <span
                    key={tech}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-surface-2 px-4 py-2 text-sm text-white transition-colors hover:border-accent/50"
                  >
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    {tech}
                  </span>
                ))}
              </Stagger>

            {project.architecture && project.architecture.length > 0 && (
              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {project.architecture.map((item, idx) => {
                  const [head, ...rest] = item.split(":");
                  return (
                    <Reveal key={item} delay={0.1 * idx} from="flip" className="h-full">
                      <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-b from-surface-2 to-surface p-6">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                          Layer {String(idx + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-3 text-base font-bold text-white">
                          {rest.length ? head : item}
                        </p>
                        {rest.length > 0 && (
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">{rest.join(":").trim()}</p>
                        )}
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ------------------------------ Gallery --------------------------- */}
        {gallery.length > 0 && (
          <section className="relative border-t border-white/5 py-16 md:py-28">
            <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
              <Reveal className="max-w-2xl">
                <p className={eyebrow}>Gallery</p>
                <h2 className={sectionTitle}><Words>A closer look.</Words></h2>
              </Reveal>
              <div className={`mt-12 grid gap-6 ${gallery.length > 1 ? "sm:grid-cols-2" : ""} ${gallery.length > 2 ? "lg:grid-cols-3" : ""}`}>
                {gallery.map((image, i) => (
                  <Reveal key={image.alt} delay={0.1 * (i % 3)} from="flip">
                    <ZoomShot
                      src={image.src!}
                      alt={image.alt}
                      className={`group relative flex w-full cursor-zoom-in ${gallery.length > 1 ? "aspect-[4/3]" : "aspect-[4/5] sm:aspect-[2/1]"} items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.tint} to-black`}
                    >
                      <div aria-hidden className="absolute inset-0 noise-grid opacity-30" />
                      {image.src?.includes("mobile") ? (
                        <PhoneFrame src={image.src} alt={image.alt} className={`relative ${gallery.length > 1 ? "w-[34%]" : "w-[52%] sm:w-[19%]"} transition-transform duration-500 group-hover:-translate-y-1`} />
                      ) : (
                        <Image
                          src={image.src!}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      )}
                      <span aria-hidden className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </ZoomShot>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ---------------------------- Next project ------------------------ */}
        <section className="relative border-t border-white/5 py-16 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <Reveal from="zoom">
              <Link
                href={`/portfolio/${next.slug}`}
                className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-surface-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${next.tint} to-black opacity-70`} />
                {next.cover && (
                  <div className="relative aspect-[16/10] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[55%]">
                    <Image
                      src={next.cover}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 55vw, 100vw"
                      className="object-cover object-left-top opacity-80 transition-all md:opacity-60 duration-700 group-hover:scale-105 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent md:bg-gradient-to-r md:from-[#161616] md:via-[#161616]/60" />
                  </div>
                )}
                <div className="relative z-10 flex flex-col justify-center p-7 sm:p-12 md:min-h-[260px] md:max-w-[55%]">
                  <p className={eyebrow}>Next Project</p>
                  <p className="font-display mt-4 text-balance text-4xl font-extrabold tracking-tight text-white transition-colors group-hover:text-accent-light sm:text-5xl">
                    {next.title}
                  </p>
                  <p className="mt-3 text-sm text-white/60 sm:text-base">{next.subtitle}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    View case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>

            <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
              <Link
                href={`/portfolio/${prev.slug}`}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" /> {prev.title}
              </Link>
              <MagneticButton
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white"
              >
                Start a similar project <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
