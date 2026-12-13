"use client";

import * as THREE from "three";

/** Bends a plane around a vertical cylinder of radius `r`; its centre stays at the origin. */
export function curvedPlane(w: number, h: number, r: number) {
  const g = new THREE.PlaneGeometry(w, h, 32, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const a = p.getX(i) / r;
    p.setX(i, Math.sin(a) * r);
    p.setZ(i, Math.cos(a) * r - r);
  }
  g.computeBoundingSphere();
  return g;
}

const vertexShader = `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;

const fragmentShader = `
varying vec2 vUv;
uniform sampler2D uMap; uniform vec3 uAccent;
uniform float uLight; uniform float uFocus; uniform float uReflect;
void main(){
  vec2 asp = vec2(1.6, 1.);
  vec2 uv = vUv;
  if (!gl_FrontFacing) uv.x = 1. - uv.x;
  vec2 q = abs(uv - .5) * asp - .5 * asp + .05;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .05;
  float aa = fwidth(d);
  float shape = 1. - smoothstep(-aa, aa, d);
  float edge = smoothstep(-.012 - aa, -.012 + aa, d);
  vec3 col = texture2D(uMap, uv).rgb;
  if (!gl_FrontFacing) col *= .35;
  col *= uLight;
  col = mix(col, mix(vec3(.16), uAccent, uFocus), edge * .9);
  float a = shape * mix(.25, 1., uLight);
  if (uReflect > .5) a *= .3 * pow(1. - vUv.y, 2.4);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`;

export type ScreenMaterial = THREE.ShaderMaterial & {
  uniforms: Record<"uLight" | "uFocus" | "uReflect", { value: number }> & {
    uMap: { value: THREE.Texture };
    uAccent: { value: THREE.Color };
  };
};

/** Screenshot material with rounded corners, an accent edge and an optional mirror fade. */
export function makeScreenMaterial(map: THREE.Texture, reflect = false) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uMap: { value: map },
      uAccent: { value: new THREE.Color("#9CE61A") },
      uLight: { value: 1 },
      uFocus: { value: 0 },
      uReflect: { value: reflect ? 1 : 0 },
    },
  }) as unknown as ScreenMaterial;
}
