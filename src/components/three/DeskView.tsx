"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { SceneMount } from "./SceneMount";
import { Still } from "./Still";
import type { DeskProps } from "./DeskScene";

const DeskScene = dynamic(() => import("./DeskScene"), { ssr: false });

/**
 * The desk as a hero backdrop. On wide screens it fills the section behind the text and fades out on the
 * text side; on phones and tablets it is a band of its own. The fades are masks, so the page glow shows through.
 */
export function DeskView({ scene, label, className = "", fallback, photo = scene.set }: { scene: DeskProps; label: string; className?: string; fallback?: ReactNode; /** Photograph used on phones and tablets. */ photo?: string }) {
  return (
    <SceneMount
      label={label}
      fallback={fallback}
      pocket={<Still name={photo} className="[mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />}
      className={`h-[21rem] sm:h-[30rem] xl:absolute xl:inset-0 xl:h-full ${className}`}
      canvasClassName="inset-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] xl:[mask-image:linear-gradient(to_right,transparent_26%,black_56%),linear-gradient(to_bottom,black_80%,transparent)] xl:[mask-composite:intersect]"
    >
      {(state) => <DeskScene {...state} {...scene} />}
    </SceneMount>
  );
}
