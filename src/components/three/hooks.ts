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

/** Slower computers, marked before the first paint by the script in layout.tsx. They run the live 3D without its camera effects. */
export const isLite = () => typeof document !== "undefined" && "lite" in document.documentElement.dataset;

export const isPocket = () => window.matchMedia(POCKET).matches;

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
  // Phones show photographs, so there is no reason to start the graphics engine just to ask.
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

/** How long the page has to rest, in ms, before heavy 3D work may run. */
const REST = 160;
let scrolledAt = -REST;
if (typeof window !== "undefined") window.addEventListener("scroll", () => (scrolledAt = performance.now()), { passive: true });

/** True while the page moves, and for a moment after. */
export const scrolling = () => performance.now() - scrolledAt < REST;

/** Resolves in a free moment while the page is not being scrolled. Loading work waits on it between small steps. */
export async function calm() {
  for (;;) {
    await new Promise<void>((done) => ("requestIdleCallback" in window ? window.requestIdleCallback(() => done(), { timeout: 200 }) : setTimeout(done, 16)));
    if (!scrolling()) return;
    await new Promise((done) => setTimeout(done, 60));
  }
}

let line: Promise<unknown> = Promise.resolve();
/** Scenes get ready one after another, never two at once. */
export function inTurn(job: () => Promise<void>) {
  const run = line.then(job, job);
  line = run.catch(() => {}).then(() => openDoor());
  return run;
}

let openDoor = () => {};
const first = new Promise<void>((done) => (openDoor = done));
/** Resolves once one scene is ready, or after a few seconds. Scenes far down the page let the nearest one go first. */
export const afterFirst = () => Promise.race([first, new Promise<void>((done) => setTimeout(done, 5000))]);
