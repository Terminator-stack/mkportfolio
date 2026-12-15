"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/55 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/[0.06] pocket:bg-[#0a0a0a]/95 pocket:backdrop-filter-none"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 h-[72px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex w-fit shrink-0 flex-col leading-none">
          <span className="font-anton text-[21px] uppercase tracking-[0.02em] text-[#EFEBE3]">Mirsub Khan</span>
          <span className="font-mono-ui mt-1.5 text-[8.5px] uppercase tracking-[0.2em] text-white/40">
            Full-stack developer, Karachi
          </span>
        </Link>

        <nav className="isolate hidden lg:flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1">
          {NAV_LINKS.map((link) => {
            const active = link.href === pathname;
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

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-white"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-black/95 backdrop-blur-xl border-b border-white/10"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {NAV_LINKS.map((link) => {
                const active = link.href === pathname;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3 text-base transition-colors border-b border-white/5 ${
                      active ? "text-white" : "text-muted hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-white"
              >
                Let&apos;s talk <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
