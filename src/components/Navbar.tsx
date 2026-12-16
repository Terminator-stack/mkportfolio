"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { KarachiTime } from "./KarachiTime";
import { MagneticButton } from "./MagneticButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/** A case study belongs to Portfolio, so that tab stays lit there. */
const isActive = (href: string, pathname: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu covers the screen: hold the page still, close on Escape, and close if the window grows past it.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        open
          ? "bg-transparent border-b border-transparent"
          : scrolled
          ? "bg-[#0a0a0a]/55 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/[0.06] pocket:bg-[#0a0a0a] pocket:backdrop-filter-none"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 h-[72px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={() => setOpen(false)} className="relative z-10 flex min-h-11 w-fit shrink-0 flex-col justify-center leading-none">
          <span className="font-anton text-[21px] uppercase tracking-[0.02em] text-[#EFEBE3]">Mirsub Khan</span>
          <span className="font-mono-ui mt-1.5 text-[9px] uppercase tracking-[0.16em] text-white/50 lg:tracking-[0.2em]">
            Full-stack developer<span className="max-lg:hidden">, Karachi</span>
          </span>
        </Link>

        <nav className="isolate hidden lg:flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href, pathname);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-[13px] tracking-[-0.005em] transition-colors ${
                  active ? "text-black" : "text-white/55 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#EFEBE3]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-5">
          <span className="font-mono-ui hidden items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/55 whitespace-nowrap xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light shadow-[0_0_10px_rgba(156,230,26,0.8)]" />
            Open for projects
          </span>
          <div className="hidden lg:block">
            <MagneticButton
              href="/contact"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]"
            >
              Start a project <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <div className="relative z-10 flex items-center gap-1 lg:hidden">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-10 items-center rounded-full border border-white/15 bg-white/[0.04] px-4 text-[13px] font-medium text-white"
            >
              Let&apos;s talk
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative -mr-3 h-12 w-12 text-white"
            >
              <span aria-hidden className={`absolute left-3 right-3 top-1/2 h-[1.5px] bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span aria-hidden className={`absolute left-3 right-3 top-1/2 h-[1.5px] bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-dvh overflow-y-auto overscroll-contain bg-[#0a0a0a] bg-[radial-gradient(70%_45%_at_90%_100%,rgba(128,194,0,0.16),transparent)] lg:hidden"
          >
            <div className="flex min-h-full flex-col justify-between px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-24 md:px-10">
              <nav aria-label="Main">
                <ul>
                  {NAV_LINKS.map((link, i) => {
                    const active = isActive(link.href, pathname);
                    return (
                      <motion.li
                        key={link.label}
                        initial={{ opacity: 0, y: 34 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.16 + i * 0.055, ease: EASE } }}
                        className="border-b border-white/[0.08]"
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="flex items-baseline gap-4 py-3 [@media(min-height:740px)]:py-4"
                        >
                          <span className="font-mono-ui w-6 text-[11px] text-white/40">0{i + 1}</span>
                          <span className={`font-anton flex-1 text-[clamp(2rem,6.4dvh,3.4rem)] uppercase leading-none ${active ? "text-accent-light" : "text-[#EFEBE3]"}`}>{link.label}</span>
                          {active ? <span aria-hidden className="h-2 w-2 self-center rounded-full bg-accent-light" /> : <ArrowUpRight aria-hidden className="h-5 w-5 self-center text-white/35" />}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.46, ease: EASE } }} className="pt-8">
                <div className="grid grid-cols-2 gap-2.5 text-sm font-semibold">
                  <a href={`mailto:${SITE.email}`} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#EFEBE3] text-black">
                    <Mail aria-hidden className="h-4 w-4" /> Email
                  </a>
                  <a href={`tel:${SITE.phoneHref}`} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] text-white">
                    <Phone aria-hidden className="h-4 w-4" /> Call
                  </a>
                </div>
                <p className="mt-5 flex items-center justify-between text-xs text-white/55">
                  <span className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-light" /> Open for projects</span>
                  <span>Karachi <KarachiTime className="text-white" /></span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
