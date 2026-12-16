"use client";

import { useSyncExternalStore } from "react";

const noop = () => {};

export function useReducedMotionPref() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Phones and tablets. Keep in step with the `pocket` variant in globals.css. */
const POCKET = "(pointer: coarse) and (max-width: 1023px)";

/** Slower computers, marked before the first paint by the script in layout.tsx. */
export const isLite = () => "lite" in document.documentElement.dataset;

/** Phones, tablets and slower computers. */
export const isPocket = () => isLite() || window.matchMedia(POCKET).matches;

/** On these, photographs stand in for the live 3D scenes. `false` on the server, so use the CSS variant for markup. */
export function usePocket() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(POCKET);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    isPocket,
    () => false,
  );
}

let webgl: boolean | undefined;
function detectWebGL() {
  // Photographs are used there, so there is no reason to start the graphics engine just to ask.
  if (isPocket()) return true;
  if (webgl === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

/** `true` on the server so the 3D path is the default; corrected on the client. */
export function useWebGL() {
  return useSyncExternalStore(() => noop, detectWebGL, () => true);
}

/** Page-wide pointer position, -1..1 on both axes, read inside frame loops. */
export const pointer = { x: 0, y: 0 };
if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}
