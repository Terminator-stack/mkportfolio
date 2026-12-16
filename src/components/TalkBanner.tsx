"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";
import { SceneMount } from "./three/SceneMount";
import { Still } from "./three/Still";

const KeyScene = dynamic(() => import("./three/KeyScene"), { ssr: false });

/** Closing banner: text on the left, a "Let's talk" return key on the right that presses along with the button. */
export function TalkBanner({ children, second }: { children: ReactNode; second?: { href: string; label: string } }) {
  const router = useRouter();
  const [held, setHeld] = useState(false);
  return (
    <Reveal from="zoom">
      <div className="relative grid overflow-hidden rounded-3xl border border-white/10 bg-surface-2 lg:min-h-[26rem] lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center px-7 pb-2 pt-10 sm:p-14">
          {children}
          <div className="mt-8 flex flex-wrap gap-2.5 sm:mt-9 sm:gap-3">
            <span onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
              <MagneticButton href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-gradient px-5 py-3.5 sm:px-7 text-sm font-semibold text-white">
                Let&apos;s talk <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </span>
            {second && (
              <MagneticButton href={second.href} className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-3.5 sm:px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                {second.label}
              </MagneticButton>
            )}
          </div>
        </div>
        <SceneMount
          pocket={
            <Link href="/contact" tabIndex={-1} aria-hidden className="absolute inset-0 hidden pocket:block">
              <Still name="key" className="[mask-image:linear-gradient(to_bottom,transparent,black_30%)]" />
            </Link>
          }
          className="h-64 cursor-pointer sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]"
          canvasClassName="inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%)] lg:[mask-image:linear-gradient(to_right,transparent,black_38%)]"
        >
          {(state) => <KeyScene {...state} held={held} onPress={() => router.push("/contact")} />}
        </SceneMount>
      </div>
    </Reveal>
  );
}
