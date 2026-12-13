"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { Fragment, useState } from "react";
import { MagneticButton } from "./MagneticButton";
import { DeskView } from "./three/DeskView";
import { useWebGL } from "./three/hooks";

const LINE_1 = ["Web", "products,"];
const LINE_2 = ["designed", "and", "built"];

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
            Available for freelance &amp; full-time work
          </motion.div>

          <motion.h1
            variants={headingContainer}
            initial="hidden"
            animate="visible"
            style={{ perspective: 800 }}
            className="font-display mt-6 text-[2.3rem] leading-[1.04] min-[400px]:text-[2.6rem] text-white sm:text-[4rem] xl:text-[4.1rem]"
          >
            <span className="sr-only">Mirsub Khan, full-stack developer: </span>
            <HeadingLine words={LINE_1} />
            <HeadingLine words={LINE_2} />
            <span className="block">
              <motion.span variants={wordVariant} className="inline-block text-accent-gradient">
                end to end.
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-pretty mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg xl:max-w-[30rem]"
          >
            I&apos;m <span className="text-white">Mirsub Khan</span>, a full-stack developer in Karachi. I build SaaS apps, admin portals and
            privacy-first browser tools with Next.js and TypeScript, from the database to the last hover state.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:items-start"
          >
            <MagneticButton
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-7 py-3.5 text-sm font-semibold text-white"
            >
              View my work <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.07]"
            >
              Let&apos;s talk
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[13px] text-muted"
          >
            <span className="w-full text-[11px] font-medium uppercase tracking-[0.28em] text-white/45">Live products</span>
            <a
              href="https://instaleadflow.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              INSTALeadFlow ↗
            </a>
            <a
              href="https://swordyslauncher.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Swordy&apos;s Launcher ↗
            </a>
            <a
              href="https://cv-craft-rho.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              CV Craft ↗
            </a>
            <a
              href="https://fiile-x.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Fiile-X ↗
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
