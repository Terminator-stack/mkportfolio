"use client";

import dynamic from "next/dynamic";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { SceneMount } from "./SceneMount";
import { WideStill } from "./Still";

const DeskScene = dynamic(() => import("./DeskScene"), { ssr: false });

/** The scene bleeds past its box, so the desk has room to fade out. */
const AROUND =
  "-inset-x-6 lg:-inset-x-[30%] -inset-y-[6%] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_82%,transparent)] lg:[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_82%,transparent),linear-gradient(to_right,transparent,black_16%,black_84%,transparent)] lg:[mask-composite:intersect]";

/** Case-study stage: the real screenshots on a desk laptop and phone; dragging moves around them. */
export function DeviceShowcase({
  screen,
  tall = false,
  mobile,
  label,
  photo,
  fallback,
}: {
  screen: string;
  tall?: boolean;
  mobile?: string;
  label: string;
  /** Photograph of this desk, for slower computers. */
  photo: string;
  fallback: ReactNode;
}) {
  const turn = useRef(0);
  const start = useRef<{ x: number; from: number } | null>(null);

  function down(e: PointerEvent<HTMLDivElement>) {
    start.current = { x: e.clientX, from: turn.current };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!start.current) return;
    turn.current = Math.max(-0.7, Math.min(0.7, start.current.from - (e.clientX - start.current.x) * 0.004));
  }
  function up() {
    start.current = null;
  }

  return (
    <div className="mx-auto max-w-[min(64rem,calc((100svh-9rem)*1.5))]">
      <div
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="cursor-grab touch-pan-y select-none active:cursor-grabbing pocket:cursor-auto"
      >
        <SceneMount label={label} fallback={
          <>
            <div className="lite-wide:opacity-0">{fallback}</div>
            <div className={`absolute hidden lite-wide:block ${AROUND}`}><WideStill name={photo} /></div>
          </>
        } canvasClassName={AROUND}>
          {(state) => <DeskScene {...state} set="case" screen={screen} tall={tall} mobile={mobile} turn={turn} />}
        </SceneMount>
      </div>
      <p className="pocket:hidden relative mt-4 text-center text-sm text-muted">Drag to look around the desk</p>
    </div>
  );
}
