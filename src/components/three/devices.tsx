"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import * as THREE from "three";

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

/** Solid rounded slab with softened edges, centred on the origin and facing +z. */
function slab(w: number, h: number, depth: number, r: number) {
  const b = Math.min(0.016, depth / 3);
  const g = new THREE.ExtrudeGeometry(roundedShape(w - b * 2, h - b * 2, r - b), {
    depth: depth - b * 2,
    bevelEnabled: true,
    bevelSize: b,
    bevelThickness: b,
    bevelSegments: 3,
    curveSegments: 12,
  });
  return g.translate(0, 0, -(depth - b * 2) / 2);
}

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
const W = 3.4;
const D = 2.36;
const LID_H = 2.2;
const BASE = 0.1;

/** Key widths per row, in key units; every row adds up to 14.5. */
const ROWS = [
  Array(14).fill(14.5 / 14),
  [...Array(13).fill(1), 1.5],
  [1.5, ...Array(13).fill(1)],
  [1.75, ...Array(11).fill(1), 1.75],
  [2.25, ...Array(10).fill(1), 2.25],
  [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1],
] as number[][];

function Keys() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new RoundedBoxGeometry(1, 0.03, 1, 2, 0.012), []);
  const count = ROWS.flat().length;
  useEffect(() => () => geometry.dispose(), [geometry]);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const unit = 2.84 / 14.5;
    let i = 0;
    let z = -0.48;
    ROWS.forEach((row, r) => {
      const depth = r === 0 ? 0.1 : 0.165;
      let x = -1.42;
      for (const k of row) {
        const w = k * unit;
        m.makeScale(w - 0.028, 1, depth);
        m.setPosition(x + w / 2, 0, z + depth / 2);
        mesh.setMatrixAt(i++, m);
        x += w;
      }
      z += depth + 0.028;
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[geometry, undefined, count]} position={[0, BASE + 0.004, -0.46]}>
      <meshStandardMaterial color="#121314" roughness={0.62} />
    </instancedMesh>
  );
}

/**
 * Aluminium laptop standing on y = 0. The lid opens when it mounts.
 * `scroll` slowly pans a tall full-page capture up and down the screen.
 */
export function Laptop({
  screen,
  screenAspect = 1.6,
  scroll = false,
  still = false,
  ...props
}: {
  screen: THREE.Texture;
  screenAspect?: number;
  scroll?: boolean;
  still?: boolean;
} & ThreeElements["group"]) {
  const lid = useRef<THREE.Group>(null);
  const face = useRef<THREE.Mesh>(null);
  const sw = W - 0.13;
  const sh = LID_H - 0.15;
  const shell = useMemo(() => [slab(W, D, BASE, 0.14), slab(W, LID_H, 0.055, 0.14), roundedPlane(W - 0.03, LID_H - 0.03, 0.125)], []);
  const geometry = useMemo(() => roundedPlane(sw, sh, 0.06, scroll ? sw / sh : screenAspect), [sw, sh, scroll, screenAspect]);

  useFrame((state, delta) => {
    if (lid.current) {
      lid.current.rotation.x = still ? -0.3 : THREE.MathUtils.damp(lid.current.rotation.x, -0.3, 2.6, Math.min(delta, 0.1));
    }
    const map = (face.current?.material as THREE.MeshStandardMaterial | undefined)?.emissiveMap;
    if (scroll && map) {
      const visible = Math.min(1, screenAspect / (sw / sh));
      // Hold at the top, glide to the bottom, hold, glide back.
      const t = still ? 0 : (state.clock.elapsedTime % 24) / 24;
      const p = THREE.MathUtils.smootherstep(t, 0.12, 0.5) - THREE.MathUtils.smootherstep(t, 0.62, 1);
      map.repeat.set(1, visible);
      map.offset.set(0, (1 - visible) * (1 - p));
    }
  });

  return (
    <group {...props}>
      <mesh geometry={shell[0]} rotation-x={-Math.PI / 2} position-y={BASE / 2} castShadow receiveShadow>
        <Aluminium />
      </mesh>
      <RoundedBox args={[2.92, 0.006, 1.14]} radius={0.003} position={[0, BASE, -0.4]}>
        <meshStandardMaterial color="#0c0d0e" roughness={0.7} />
      </RoundedBox>
      <Keys />
      <mesh position={[0, BASE + 0.0015, 0.7]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.36, 0.8]} />
        <meshStandardMaterial color="#8f9193" roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh position={[0, BASE + 0.003, 0.7]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.345, 0.785]} />
        <meshStandardMaterial color="#adafb1" roughness={0.3} metalness={0.9} />
      </mesh>
      <group ref={lid} position={[0, BASE - 0.005, -D / 2 + 0.06]} rotation-x={still ? -0.3 : 1.5}>
        <mesh geometry={shell[1]} position={[0, LID_H / 2, 0]} castShadow>
          <Aluminium />
        </mesh>
        <mesh position={[0, LID_H / 2, 0.0285]} geometry={shell[2]}>
          <meshStandardMaterial color="#050505" roughness={0.2} />
        </mesh>
        <mesh ref={face} position={[0, LID_H / 2 + 0.005, 0.03]} geometry={geometry}>
          <Display map={screen} />
        </mesh>
      </group>
    </group>
  );
}

/** Glass-fronted slab lying flat, face up, its underside on y = 0. */
function Handheld({
  screen,
  w,
  h,
  depth,
  radius,
  bezel,
  aspect,
  children,
  ...props
}: { screen: THREE.Texture; w: number; h: number; depth: number; radius: number; bezel: number; aspect: number } & ThreeElements["group"]) {
  const [body, glass, face] = useMemo(
    () => [
      slab(w, h, depth, radius),
      roundedPlane(w - 0.025, h - 0.025, radius - 0.012),
      roundedPlane(w - bezel * 2, h - bezel * 2, Math.max(0.02, radius - bezel), aspect),
    ],
    [w, h, depth, radius, bezel, aspect],
  );
  return (
    <group {...props}>
      <group rotation-x={-Math.PI / 2} position-y={depth / 2}>
        <mesh geometry={body} castShadow>
          <meshStandardMaterial color="#4b4d50" metalness={0.9} roughness={0.34} />
        </mesh>
        <mesh geometry={glass} position-z={depth / 2 + 0.001}>
          <meshStandardMaterial color="#040404" roughness={0.12} />
        </mesh>
        <mesh geometry={face} position-z={depth / 2 + 0.0025}>
          <Display map={screen} roughness={0.14} />
        </mesh>
        {children}
      </group>
    </group>
  );
}

export function Phone(props: { screen: THREE.Texture } & ThreeElements["group"]) {
  return (
    <Handheld w={0.8} h={1.66} depth={0.088} radius={0.13} bezel={0.03} aspect={360 / 780} {...props}>
      <mesh position={[0, 0.735, 0.048]} rotation-z={Math.PI / 2}>
        <capsuleGeometry args={[0.024, 0.13, 4, 12]} />
        <meshStandardMaterial color="#000" roughness={0.2} />
      </mesh>
    </Handheld>
  );
}

export function Tablet(props: { screen: THREE.Texture } & ThreeElements["group"]) {
  return <Handheld w={2.72} h={1.96} depth={0.07} radius={0.12} bezel={0.1} aspect={1.6} {...props} />;
}

/** Aluminium easel that holds a handheld up at an angle. Children lie in its tilted plane. */
export function Easel({ tilt = 1.15, width = 0.7, children, ...props }: { tilt?: number; width?: number } & ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh position={[0, 0.02, -0.16]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.04, 0.8]} />
        <Aluminium />
      </mesh>
      <mesh position={[0, 0.34, -0.3]} rotation-x={tilt - Math.PI / 2} castShadow>
        <boxGeometry args={[width * 0.75, 0.66, 0.04]} />
        <Aluminium />
      </mesh>
      <mesh position={[0, 0.07, 0.16]} castShadow>
        <boxGeometry args={[width * 0.75, 0.09, 0.03]} />
        <Aluminium />
      </mesh>
      <group position={[0, 0.045, 0.13]} rotation-x={tilt}>
        {children}
      </group>
    </group>
  );
}
