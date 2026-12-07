import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";

const WITH_COVERS = PROJECTS.filter((p) => p.cover);

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...WITH_COVERS].reverse() : WITH_COVERS;
  return (
    <div className="marquee-row flex w-max gap-5" data-reverse={reverse || undefined}>
      {/* Two copies make the loop seamless; the second copy is hidden from screen readers. */}
      {[0, 1].map((copy) =>
        items.map((p) => (
          <Link
            key={`${copy}-${p.slug}`}
            href={`/portfolio/${p.slug}`}
            aria-hidden={copy === 1 || undefined}
            tabIndex={copy === 1 ? -1 : undefined}
            className="group relative block w-[300px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-surface-2 sm:w-[380px]"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={p.cover!}
                alt={copy === 0 ? `${p.title} screenshot` : ""}
                fill
                sizes="380px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-white">{p.title}</p>
                  <p className="text-[11px] text-white/60">{p.category}</p>
                </div>
                <span className="translate-y-1 rounded-full bg-accent-gradient px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  View ↗
                </span>
              </div>
            </div>
          </Link>
        )),
      )}
    </div>
  );
}

export function WorkMarquee() {
  return (
    <section aria-label="Selected work" className="relative overflow-hidden border-t border-white/5 py-16 md:py-20">
      <div className="mx-auto mb-10 flex max-w-7xl items-end justify-between gap-6 px-6 md:px-10 lg:px-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Selected Work</p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {PROJECTS.length} products, designed &amp; shipped.
          </h2>
        </div>
        <Link href="/portfolio" className="hidden text-sm font-semibold text-muted transition-colors hover:text-white sm:block">
          Browse all →
        </Link>
      </div>
      <div className="marquee-mask flex flex-col gap-5">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
