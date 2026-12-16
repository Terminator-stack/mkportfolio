"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUp, Mail, Phone } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { KarachiTime } from "./KarachiTime";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";
import { Monogram } from "@/components/Monogram";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];
const SERVICE_LINKS = [
  "Full Stack Development",
  "AI Development",
  "SaaS Development",
  "CRM Dashboards",
  "API Integrations",
  "SEO Optimization",
];
const SOCIALS = [
  { icon: FaGithub, label: "GitHub", href: SITE.github },
];

export function Footer() {
  const router = useRouter();

  /** Carries the address over to the contact form, where the visitor finishes the message. */
  function startMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    sessionStorage.setItem("contact-email", email);
    window.dispatchEvent(new Event("contact-email"));
    router.push("/contact#contact-form");
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 lg:px-16 lg:pb-14 lg:pt-20">
        <Reveal>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-8">
            <div className="col-span-2 lg:col-span-4">
              <Link href="/" className="flex items-center gap-3">
                <Monogram className="h-11 w-11 text-xl" />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-semibold tracking-tight text-white">
                    Mirsub Khan
                  </span>
                  <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
                    Full-stack developer
                  </span>
                </span>
              </Link>
              <p className="mt-6 max-w-sm text-sm text-muted sm:text-base">
                {SITE.tagline}
              </p>
              <div className="mt-6 flex gap-3">
                {SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-surface-2 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              <form
                onSubmit={startMessage}
                className="mt-8 flex max-w-sm items-center gap-2 rounded-full border border-white/10 bg-surface-2 p-1 pl-5 focus-within:border-accent/50"
              >
                <input
                  type="email"
                  name="email"
                  aria-label="Your email"
                  required
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="h-11 w-full min-w-0 bg-transparent text-base sm:text-sm text-white placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Start a message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-gradient text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Quick Links
              </h4>
              <ul className="mt-4 lg:mt-5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="block py-2.5 text-sm text-muted transition-colors hover:text-accent lg:py-1.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Services
              </h4>
              <ul className="mt-4 lg:mt-5">
                {SERVICE_LINKS.map((link) => (
                  <li key={link}>
                    <Link
                      href="/services"
                      className="block py-2.5 text-sm text-muted transition-colors hover:text-accent lg:py-1.5"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Contact Info
              </h4>
              <ul className="mt-4 lg:mt-5">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex min-h-11 items-center gap-3 text-sm text-muted transition-colors hover:text-accent lg:min-h-9"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" />
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${SITE.phoneHref}`}
                    className="flex min-h-11 items-center gap-3 text-sm text-muted transition-colors hover:text-accent lg:min-h-9"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" />
                    {SITE.phoneDisplay} ({SITE.locationShort})
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-hidden px-4">
        <p className="footer-mark font-display whitespace-nowrap text-center text-[12.6vw] lg:text-[14.2vw] font-black leading-[0.76] tracking-[-0.05em]">MIRSUB KHAN</p>
      </div>

      <div className="relative border-t border-white/5 bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-8 text-center md:flex-row md:justify-between md:px-10 md:text-left lg:px-16">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Mirsub Khan. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted">
            <span>
              Karachi <KarachiTime className="text-white" />
            </span>
            <Link href="/privacy" className="py-3 transition-colors hover:text-accent">Privacy Policy</Link>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-1 py-3 transition-colors hover:text-accent">
              Top <ArrowUp aria-hidden className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
