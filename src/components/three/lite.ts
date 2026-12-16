import * as THREE from "three";

/** Most pixels a scene may draw per frame on slower computers: about a 1440 x 800 window. */
const PIXELS = 1_150_000;
/** Least sharpness the pace keeper may fall back to. */
export const FLOOR = 0.55;

/** Sharpness that keeps a canvas of this size within the budget. */
export const budget = (w: number, h: number) => Math.min(1, Math.sqrt(PIXELS / Math.max(1, w * h)));

let done = false;
/**
 * Slower computers: leaves out the second, lacquer layer of every material. It lights each pixel twice
 * for a faint extra sheen, and cost about half of every frame on the wide desk.
 */
export function dropLacquer() {
  if (done) return;
  done = true;
  Object.defineProperty(THREE.MeshPhysicalMaterial.prototype, "clearcoat", { get: () => 0, set() {}, configurable: true });
}
