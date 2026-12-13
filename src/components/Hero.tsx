"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { Fragment, useState } from "react";
import { MagneticButton } from "./MagneticButton";
import { DeskView } from "./three/DeskView";
import { useWebGL } from "./three/hooks";

const LINE_1 = ["Hi,", "I'm"];
const TITLE_WORDS = [
  "Full-Stack",
  "Developer",
  "&",
  "Software",
  "Engineer.",
];

const headingContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.15 },
  },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 36, rotateX: -50, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

function HeadingLine({ words, className }: { words: string[]; className?: string }) {
  return (
    <span className={`block ${className ?? ""}`}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <motion.span variants={wordVariant} className="inline-block">
            {word}
          </motion.span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

export function Hero() {
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const webgl = useWebGL();
  const [muted, setMuted] = useState(true);
  const [videoErrored, setVideoErrored] = useState(false);

  function toggleMute() {
    setMuted((v) => !v);
  }

  return (
    <section id="home" className="relative overflow-hidden xl:min-h-screen">
      {/* Feeds the laptop screen; shown directly only when WebGL is unavailable. */}
      <video
        ref={setVideo}
        autoPlay
        muted={muted}
        loop
        playsInline
        onError={() => setVideoErrored(true)}
        aria-hidden
        className={`absolute inset-0 h-full w-full object-cover ${webgl ? "pointer-events-none opacity-0" : ""}`}
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden
        className={`absolute inset-0 ${webgl ? "noise-grid opacity-60 [mask-image:radial-gradient(60%_60%_at_30%_40%,black,transparent)]" : "bg-gradient-to-r from-black via-black/75 to-black/20"}`}
      />

      <div className="max-xl:relative max-xl:pt-20">
        {video && webgl ? (
          <DeskView scene={{ set: "hero", video }} label="A laptop on a desk playing Mirsub Khan's introduction, next to a phone running Stockroom" />
        ) : (
          <div className={webgl ? "h-[21rem] sm:h-[30rem] xl:hidden" : ""} />
        )}
        {!videoErrored && (
          <button
            onClick={toggleMute}
            aria-label={muted ? "Unmute introduction video" : "Mute introduction video"}
            className="absolute bottom-3 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70 xl:bottom-6"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        )}
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-6 pb-12 pt-2 md:px-10 lg:px-16 xl:pointer-events-none xl:min-h-screen xl:pt-24">
        <div className="max-w-2xl xl:pointer-events-auto xl:max-w-[34rem]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available For Freelance &amp; Full-Time Work
          </motion.div>

          <motion.h1
            variants={headingContainer}
            initial="hidden"
            animate="visible"
            style={{ perspective: 800, WebkitTextStroke: "0.6px currentColor" }}
            className="font-display text-balance mt-3 text-[2.6rem] font-black leading-[1.22] tracking-tight text-white sm:text-6xl xl:text-[3.1rem]"
          >
            <span className="block pb-1">
              {LINE_1.map((word) => (
                <Fragment key={word}>
                  <motion.span variants={wordVariant} className="inline-block">
                    {word}
                  </motion.span>{" "}
                </Fragment>
              ))}
              <motion.span variants={wordVariant} className="inline-block text-accent-gradient">
                Mirsub Khan.
              </motion.span>
            </span>
            <HeadingLine words={TITLE_WORDS} className="pt-1" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-balance mt-3 max-w-xl text-base text-muted sm:text-lg xl:max-w-[30rem]"
          >
            Software Engineer specializing in AI systems, SaaS platforms, custom gaming software, developer tools, and high-performance web products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:items-start"
          >
            <MagneticButton
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-gradient px-8 py-3.5 text-sm font-semibold text-white"
            >
              View My Work <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Let&apos;s Talk
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted"
          >
            <span className="w-full font-semibold uppercase tracking-wider text-white">Featured Real Work</span>
            <a
              href="https://instaleadflow.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white hover:border-accent hover:text-accent transition-colors"
            >
              INSTALeadFlow ↗
            </a>
            <a
              href="https://swordyslauncher.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white hover:border-accent hover:text-accent transition-colors"
            >
              Swordy&apos;s Launcher ↗
            </a>
            <a
              href="https://cv-craft-rho.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white hover:border-accent hover:text-accent transition-colors"
            >
              CV Craft ↗
            </a>
            <a
              href="https://fiile-x.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white hover:border-accent hover:text-accent transition-colors"
            >
              Fiile-X ↗
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-5 flex flex-col items-start gap-2"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-muted">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-4 w-px bg-gradient-to-b from-accent to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
