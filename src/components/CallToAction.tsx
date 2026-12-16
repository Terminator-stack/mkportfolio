import { Words } from "./Reveal";
import { TalkBanner } from "./TalkBanner";

/** Closing section of a page: one line of text, the "Let's talk" button and a second way on. */
export function CallToAction({ title, text, second }: { title: string; text: string; second: { href: string; label: string } }) {
  return (
    <section className="relative border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <TalkBanner second={second}>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            <Words>{title}</Words>
          </h2>
          <p className="mt-4 max-w-md text-base text-muted sm:text-lg">{text}</p>
        </TalkBanner>
      </div>
    </section>
  );
}
