import * as THREE from "three";

const look = new THREE.Vector3();
const dir = new THREE.Vector3();

const queries = new Map<number, MediaQueryList>();

/** Same test as the CSS breakpoints: the canvas is narrower than the window when there is a scrollbar. */
export function minWidth(px: number) {
  let query = queries.get(px);
  if (!query) queries.set(px, (query = window.matchMedia(`(min-width: ${px}px)`)));
  return query.matches;
}

/**
 * Places the camera along `eye` (a direction) so a subject `span` wide and `tall` high fits its part of
 * the canvas. With `side` the subject sits right of centre, beside the text.
 */
export function frameShot(
  camera: THREE.Camera,
  size: { width: number; height: number },
  shot: { at: [number, number, number]; eye: [number, number, number]; span: number; tall: number; side?: boolean; top?: number; bottom?: number; zoom?: number },
) {
  const cam = camera as THREE.PerspectiveCamera;
  const { top = 0, bottom = 0 } = shot;
  const { side } = shot;
  const w = side ? size.width * 0.56 : size.width;
  const h = size.height - top - bottom;
  const tan = Math.tan((cam.fov * Math.PI) / 360);
  const distance = Math.max((shot.span * size.height) / w, (shot.tall * size.height) / h) / (2 * tan) / (shot.zoom ?? 1);
  look.set(...shot.at);
  cam.position.copy(look).addScaledVector(dir.set(...shot.eye).normalize(), distance);
  cam.lookAt(look);
  cam.setViewOffset(size.width, size.height, side ? -size.width * 0.2 : 0, (bottom - top) / 2, size.width, size.height);
}
