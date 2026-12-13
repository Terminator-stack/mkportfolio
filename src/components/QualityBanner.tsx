import { TalkBanner } from "./TalkBanner";

export function QualityBanner() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <TalkBanner second={{ href: "#projects", label: "See Featured Work" }}>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Quality Standard</p>
          <p className="mt-5 max-w-lg text-balance text-2xl font-bold leading-snug text-white sm:text-[1.75rem]">
            Every project comes with structured concept reviews, revision rounds, and full documentation at handoff — so what you approve is exactly what gets delivered, on time.
          </p>
        </TalkBanner>
      </div>
    </section>
  );
}
