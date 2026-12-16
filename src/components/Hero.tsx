"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const CREAM = "text-[#EFEBE3]";

const STATS = [
  { value: "9", label: "Products shipped" },
  { value: "7", label: "Live demos" },
  { value: "2024", label: "Building since" },
];

const TICKER = ["SaaS platforms", "Admin portals", "AI systems", "Desktop software", "Browser tools", "Lead automation"];

/** Entrance in CSS, so it starts with the first paint instead of waiting for the page's JavaScript. */
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

/** Editorial hero: the name set huge behind a cut-out portrait, with copy and stats either side. */
export function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-[radial-gradient(55%_60%_at_50%_42%,rgba(120,160,20,0.20),transparent_72%)] pt-20"
      >
        <div className="relative mx-auto max-w-[1104px] px-5 md:px-8 lg:px-0">
          <h1
            {...rise(0)}
            className={`hero-rise font-anton select-none text-center uppercase leading-[0.95] ${CREAM} text-[17.4vw] lg:text-[198px]`}
          >
            <span className="sr-only">Full-stack developer </span>
            Mirsub Khan
          </h1>

          <div className="relative -mt-[13vw] flex flex-col lg:-mt-[118px] lg:grid lg:grid-cols-[330px_1fr_270px] lg:items-end lg:gap-0">
            {/* Portrait first on small screens, centred column on large ones */}
            <div className="pointer-events-none relative order-first mx-auto flex h-[112vw] max-h-[620px] w-full justify-center lg:order-none lg:h-[650px] lg:max-h-none">
              <div
                aria-hidden
                className="absolute left-1/2 top-[14%] h-[78%] w-[115%] max-w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(156,230,26,0.24),transparent)]"
              />
              <div {...rise(0.08)} className="hero-rise hero-portrait relative h-full aspect-[670/983]">
                <Image
                  src="/images/mirsub-cutout.png"
                  alt="Mirsub Khan"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, 80vw"
                  className="object-contain object-bottom [mask-image:linear-gradient(180deg,#000_72%,transparent_99%)]"
                />
              </div>
            </div>

            <div {...rise(0.18)} className="hero-rise relative z-10 pt-8 lg:order-first lg:pb-14 lg:pt-0">
              <p className={`font-editorial text-[28px] italic leading-[1.1] tracking-[-0.01em] ${CREAM} lg:text-[30px]`}>
                Software people actually use.
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/60">
                Full-stack developer in Karachi. I design and build SaaS apps, admin portals and browser tools with Next.js and
                TypeScript, from the database to launch.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <MagneticButton
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full bg-[#EFEBE3] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white"
                >
                  View the work <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.02] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.07]"
                >
                  Let&apos;s talk
                </MagneticButton>
              </div>
            </div>

            <dl {...rise(0.26)} className="hero-rise relative z-10 grid grid-cols-3 gap-4 pt-9 pb-9 lg:block lg:pb-14 lg:pt-0">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end gap-2 border-t border-white/15 pt-4 lg:flex-row lg:items-center lg:justify-between lg:border-white/10 lg:py-3">
                  <dt className="font-mono-ui text-[10px] uppercase leading-snug tracking-[0.1em] text-white/60 lg:order-last lg:tracking-[0.16em]">{s.label}</dt>
                  <dd className="font-anton text-[38px] lg:text-[44px] leading-none text-accent-light">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="font-mono-ui relative z-10 flex items-center justify-between border-t border-white/10 bg-black/60 py-5 text-[10px] uppercase tracking-[0.16em] text-white/45 backdrop-blur-sm">
            <span>MK. 01 / 09</span>
            <span className="flex items-center gap-9">
              <span className="hidden sm:inline">Next.js · TypeScript · Supabase · Vercel</span>
              <a href="#work" className="-my-4 py-4 text-white/75 transition-colors hover:text-white">
                Scroll ↓
              </a>
            </span>
          </div>
        </div>
      </section>

      <section aria-label="What I build" className="ticker-wrap overflow-hidden border-y border-white/[0.08] py-6 md:py-8">
        <div className="ticker-row flex w-max items-center">
          {[0, 1].map((copy) =>
            TICKER.map((word, i) => (
              <span key={`${copy}-${word}`} aria-hidden={copy === 1 || undefined} className="flex items-center">
                <span
                  className={`font-editorial whitespace-nowrap px-6 text-[34px] italic leading-[1.1] md:px-10 md:text-[52px] ${
                    i % 2 ? "text-white/45" : CREAM
                  }`}
                >
                  {word}
                </span>
                <span className="h-2 w-2 rounded-full bg-accent-light" />
              </span>
            )),
          )}
        </div>
      </section>
    </>
  );
}
