import { Words } from "../Reveal";
import { TalkBanner } from "../TalkBanner";

export function ServicesCTA() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <TalkBanner second={{ href: "/portfolio", label: "See Results" }}>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            <Words>Have a project in mind?</Words>
          </h2>
          <p className="mt-4 max-w-md text-base text-muted sm:text-lg">Let&apos;s talk about how I can bring it to life, end to end.</p>
        </TalkBanner>
      </div>
    </section>
  );
}
