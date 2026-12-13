import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/heroes/PageHero";
import { Reveal, Words } from "@/components/Reveal";
import { DeskView } from "@/components/three/DeskView";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "What this site does and does not do with your information." };

const PARTS = [
  ["Visiting", "This site sets no cookies and has no analytics or advertising code. The host, Vercel, may keep standard server logs such as IP address and browser type to run and protect the service."],
  ["The contact form", "What you type goes only into the message you send me. It is delivered by email, either from your own mail app or through the mail service EmailJS. The site does not keep a copy."],
  ["What I do with messages", "I use them to reply to you and to discuss your project. I do not sell them or share them with advertisers."],
  ["Links", "Project links lead to separate sites, and some of those have accounts and storage of their own."],
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        <PageHero
          eyebrow="Privacy"
          title={<>Privacy, in <span className="text-accent-gradient">plain words.</span></>}
          description="What this site does, and does not do, with your information."
          scene={<DeskView scene={{ set: "privacy" }} label="A brass padlock closing on a desk, next to a sealed letter" />}
        />
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          {PARTS.map(([title, body], i) => (
            <Reveal key={title} from={i % 2 ? "right" : "left"} className="mb-6">
              <section className="rounded-2xl border border-white/10 bg-surface-2 p-7 sm:p-8">
                <h2 className="text-xl font-bold text-white">
                  <Words>{title}</Words>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{body}</p>
              </section>
            </Reveal>
          ))}
          <Reveal>
            <p className="mt-10 text-base leading-relaxed text-muted">
              To have a message deleted, write to{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-accent">
                {SITE.email}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
