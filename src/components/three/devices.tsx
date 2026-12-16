"use client";

import { useEffect, useMemo } from "react";
import type { ThreeElements } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { PhoneBody, TabletBody } from "./real";

/* One scene unit is about 9 cm, so every object keeps its real proportions. */

function roundedShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y).absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r).absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h).absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r).absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Flat rounded rectangle whose UVs crop the texture like CSS `object-cover`, pinned to the top. */
export function roundedPlane(w: number, h: number, r: number, texAspect = w / h) {
  const g = new THREE.ShapeGeometry(roundedShape(w, h, r), 10);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  const box = w / h;
  const su = Math.min(1, box / texAspect);
  const sv = Math.min(1, texAspect / box);
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / w + 0.5;
    const v = pos.getY(i) / h + 0.5;
    uv.setXY(i, 0.5 + (u - 0.5) * su, 1 - (1 - v) * sv);
  }
  return g;
}

/** The WebP copy of a project screenshot: a third of the download, same pixels. Make one for every new .jpg in public/projects. */
export const lean = (src: string) => src.replace(/\.jpg$/, ".webp");

/** Texture setup for screenshots: keeps text readable when the screen is turned. */
export function crisp(t: THREE.Texture | THREE.Texture[]) {
  for (const tex of Array.isArray(t) ? t : [t]) {
    tex.anisotropy = 12;
    tex.colorSpace = THREE.SRGBColorSpace;
  }
}

/** A lit display under glass: the picture glows and the room still reflects in it. */
function Display({ map, roughness = 0.22 }: { map: THREE.Texture; roughness?: number }) {
  return (
    <meshPhysicalMaterial key={map.uuid} color="#020202" emissive="#ffffff" emissiveMap={map} emissiveIntensity={0.9} envMapIntensity={0.35} roughness={roughness} clearcoat={1} clearcoatRoughness={0.04} />
  );
}

const Aluminium = () => <meshPhysicalMaterial color="#aeb0b3" metalness={1} roughness={0.3} clearcoat={0.15} clearcoatRoughness={0.4} />;
export { RealLaptop as Laptop } from "./real";

/** iPhone lying face up, its camera bump on y = 0. */
export function Phone({ screen, ...props }: { screen: THREE.Texture } & ThreeElements["group"]) {
  const face = useMemo(() => roundedPlane(0.745, 1.6, 0.095, 360 / 780), []);
  useEffect(() => () => face.dispose(), [face]);
  return (
    <group {...props}>
      <group rotation-x={-Math.PI / 2} position-y={0.0755}>
        <PhoneBody />
        <mesh geometry={face} position-z={0.0585}>
          <Display map={screen} roughness={0.14} />
        </mesh>
        <mesh position={[0, 0.735, 0.059]}>
          <shapeGeometry args={[ISLAND, 12]} />
          <meshStandardMaterial color="#000" roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
const ISLAND = roundedShape(0.2, 0.056, 0.028);

/** iPad lying face up in landscape. */
export function Tablet({ screen, ...props }: { screen: THREE.Texture } & ThreeElements["group"]) {
  const face = useMemo(() => roundedPlane(2.5, 1.73, 0.06, 1.6), []);
  useEffect(() => () => face.dispose(), [face]);
  return (
    <group {...props}>
      <TabletBody />
      <mesh geometry={face} rotation-x={-Math.PI / 2} position-y={0.0625}>
        <Display map={screen} roughness={0.14} />
      </mesh>
    </group>
  );
}

/** Aluminium easel that holds a handheld up at an angle. Children lie in its tilted plane. */
export function Easel({ tilt = 1.15, width = 0.7, children, ...props }: { tilt?: number; width?: number } & ThreeElements["group"]) {
  return (
    <group {...props}>
      <RoundedBox args={[width, 0.05, 0.8]} radius={0.022} smoothness={5} position={[0, 0.025, -0.16]} castShadow receiveShadow>
        <Aluminium />
      </RoundedBox>
      <RoundedBox args={[width * 0.75, 0.66, 0.05]} radius={0.022} smoothness={5} position={[0, 0.34, -0.3]} rotation-x={tilt - Math.PI / 2} castShadow>
        <Aluminium />
      </RoundedBox>
      <RoundedBox args={[width * 0.75, 0.1, 0.035]} radius={0.016} smoothness={5} position={[0, 0.07, 0.16]} castShadow>
        <Aluminium />
      </RoundedBox>
      <group position={[0, 0.045, 0.13]} rotation-x={tilt}>
        {children}
      </group>
    </group>
  );
}
