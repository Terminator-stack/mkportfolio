"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTexture } from "./textures";
import { isLite } from "./hooks";
import type { Focus } from "./desk";

/*
 * The long desk of the roadmap: scanned smoked walnut, stitched leather mats and window light.
 * Textures: smoked_walnut_veneer and brown_leather, Poly Haven, CC0.
 */

const WIDTH = 44;
const DEPTH = 30;
const GRAIN = 11; // one repeat of the veneer, in scene units (about 110 cm)

function repeatWood(maps: THREE.Texture[]) {
  for (const t of maps) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(WIDTH / GRAIN, DEPTH / GRAIN);
    t.anisotropy = 12;
  }
  maps[0].colorSpace = THREE.SRGBColorSpace;
}

/** Keeps the grain fixed to the world while the plane follows the camera. */
function slide(maps: THREE.Texture[], x: number) {
  for (const t of maps) t.offset.x = x / GRAIN;
}

export function WalnutDesk({ focus }: { focus: Focus }) {
  const maps = useTexture(
    ["/textures/smoked_walnut_veneer_diffuse.webp", "/textures/smoked_walnut_veneer_nor_gl.webp", "/textures/smoked_walnut_veneer_rough.webp"],
    (t) => repeatWood(t as THREE.Texture[]),
  );
  const material = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({
      map: maps[0],
      color: "#5a4a40",
      normalMap: maps[1],
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughnessMap: maps[2],
      roughness: 0.82,
      transparent: true,
    });
    const uniforms = { uFocus: { value: new THREE.Vector3() } };
    m.userData.uniforms = uniforms;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWorld;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWorld=(modelMatrix*vec4(position,1.)).xyz;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWorld; uniform vec3 uFocus;")
        // The far side of the room stays dark.
        .replace("#include <opaque_fragment>", "#include <opaque_fragment>\ngl_FragColor.a*=1.-smoothstep(4.,9.5,length((vWorld.xz-uFocus.xz)*vec2(.72,1.)));");
    };
    return m;
  }, [maps]);
  const ref = useRef<THREE.Mesh>(null);
  useEffect(() => () => material.dispose(), [material]);
  useFrame(() => {
    if (!ref.current) return;
    (ref.current.material as THREE.Material).userData.uniforms.uFocus.value.copy(focus.current);
    ref.current.position.x = focus.current.x;
    slide(maps, focus.current.x);
  });
  return (
    <mesh ref={ref} rotation-x={-Math.PI / 2} material={material} receiveShadow>
      <planeGeometry args={[WIDTH, DEPTH]} />
    </mesh>
  );
}

const MAT = { w: 6.7, d: 4, r: 0.16, h: 0.045, z: 0.1 };

function outline(w: number, d: number, r: number) {
  const s = new THREE.Shape();
  const x = w / 2 - r;
  const y = d / 2 - r;
  s.absarc(x, y, r, 0, Math.PI / 2, false);
  s.absarc(-x, y, r, Math.PI / 2, Math.PI, false);
  s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5, false);
  s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2, false);
  s.closePath();
  return s;
}

const matBody = new THREE.ExtrudeGeometry(outline(MAT.w - 0.03, MAT.d - 0.03, MAT.r), { depth: MAT.h - 0.03, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 4, curveSegments: 10 });
const stitch = new THREE.CapsuleGeometry(0.0065, 0.05, 3, 6);
const stitches = outline(MAT.w - 0.17, MAT.d - 0.17, MAT.r - 0.05).getSpacedPoints(Math.round((2 * (MAT.w + MAT.d)) / 0.095));
const thread = new THREE.MeshStandardMaterial({ color: "#b08d62", roughness: 0.8 });

function grainLeather(maps: THREE.Texture[]) {
  for (const t of maps) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / 3.4, 1 / 3.4);
    t.anisotropy = 12;
  }
}

/** Black leather desk mat with a hand-stitched edge. Its top is `DeskMat.height` above the desk. */
export function DeskMat() {
  const [normal, rough] = useTexture(["/textures/brown_leather_nor_gl.webp", "/textures/brown_leather_rough.webp"], (t) => grainLeather(t as THREE.Texture[]));
  const seam = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    for (let i = 0; i < stitches.length - 1; i++) {
      const a = stitches[i];
      const b = stitches[i + 1];
      o.position.set(a.x, a.y, MAT.h + 0.001);
      o.rotation.z = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2;
      o.updateMatrix();
      seam.current?.setMatrixAt(i, o.matrix);
    }
    if (seam.current) seam.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group rotation-x={-Math.PI / 2} position-z={MAT.z}>
      <mesh geometry={matBody} position-z={0.015} castShadow receiveShadow>
        <meshStandardMaterial color="#1b1a19" normalMap={normal} normalScale={[1.1, 1.1]} roughnessMap={rough} roughness={0.95} />
      </mesh>
      <instancedMesh ref={seam} args={[stitch, thread, stitches.length - 1]} receiveShadow />
    </group>
  );
}
DeskMat.height = MAT.h;

/* Window light. A spot far away throws a picture of a window with leaves in front of it, like a film gobo. */
const FROM = new THREE.Vector3(-13, 17, -11);
const REACH = FROM.length();
const SPREAD = 16; // width of the thrown picture on the desk, in scene units
const ANGLE = Math.atan(SPREAD / 2 / REACH);
const SIZE = 512;
const forward = FROM.clone().negate().normalize();
const right = forward.clone().cross(new THREE.Vector3(0, 1, 0)).normalize();
const up = right.clone().cross(forward);

/** Draws small and scales up, which softens every edge; canvas blur filters do not work in Safari. */
function paintWindow() {
  const layer = (px: number, draw: (c: CanvasRenderingContext2D) => void) => {
    const el = document.createElement("canvas");
    el.width = el.height = px;
    const c = el.getContext("2d")!;
    c.scale(px / 100, px / 100);
    draw(c);
    return el;
  };
  const panes = layer(44, (c) => {
    c.fillStyle = "#3a3f4a";
    c.fillRect(0, 0, 100, 100);
    c.fillStyle = "#ffffff";
    for (const x of [7, 30, 57, 80]) for (const y of [6, 54]) c.fillRect(x, y, 19, 41);
  });
  const leaves = layer(84, (c) => {
    c.fillStyle = "rgba(38,42,50,.8)";
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (const [ox, oy, lean] of [[18, 92, -1.2], [70, 88, -1.9], [46, 40, -0.9]]) {
      for (let i = 0; i < 13; i++) {
        const t = i / 13;
        c.save();
        c.translate(ox + Math.cos(lean) * t * 34, oy + Math.sin(lean) * t * 34);
        c.rotate(lean + (i % 2 ? 0.9 : -0.9) + rand() * 0.3);
        c.beginPath();
        c.ellipse(5, 0, 5.5 - t * 2, 1.7 - t * 0.5, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }
  });
  return layer(SIZE, (c) => {
    c.imageSmoothingQuality = "high";
    c.drawImage(panes, 0, 0, 100, 100);
    c.drawImage(leaves, 0, 0, 100, 100);
  });
}

const MORNING = new THREE.Color("#ffe9d0");
const EVENING = new THREE.Color("#ffc793");
const TEXEL = SPREAD / 2048;

/** Daylight through a window. It follows the camera, but its pattern stays where it fell on the desk. */
export function WindowSun({ focus, day, moving }: { focus: Focus; day: RefObject<number>; /** Shadows are only redrawn while this is true. */ moving: () => boolean }) {
  const light = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  const { texture, tile } = useMemo(() => {
    const el = document.createElement("canvas");
    el.width = el.height = SIZE;
    const texture = new THREE.CanvasTexture(el);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    return { texture, tile: paintWindow() };
  }, []);
  const drawn = useRef<{ map: THREE.Texture | null; x: number }>({ map: null, x: 0 });
  useEffect(() => () => texture.dispose(), [texture]);
  const n = useRef(0);
  useFrame(({ gl }) => {
    const l = light.current;
    if (!l) return;
    if (isLite()) {
      // The light, its window pattern and the shadows move together, a few times a second.
      gl.shadowMap.autoUpdate = l.shadow.autoUpdate = false;
      if (n.current++ % 6 || !moving()) return;
      gl.shadowMap.needsUpdate = l.shadow.needsUpdate = true;
    } else l.shadow.autoUpdate = moving();
    // Snapped to the shadow grid so edges do not crawl while the camera travels.
    const x = Math.round(focus.current.x / TEXEL) * TEXEL;
    l.position.set(FROM.x + x, FROM.y, FROM.z);
    target.position.set(x, 0, 0);
    target.updateMatrixWorld();
    l.color.lerpColors(MORNING, EVENING, THREE.MathUtils.clamp(day.current, 0, 1));
    const { map } = l;
    if (map && (drawn.current.map !== map || drawn.current.x !== x)) {
      drawn.current = { map, x };
      const c = (map.image as HTMLCanvasElement).getContext("2d")!;
      const wrap = (v: number) => ((v % SIZE) + SIZE) % SIZE;
      const dx = wrap(((-x * right.x) / SPREAD) * SIZE);
      const dy = wrap(((x * up.x) / SPREAD) * SIZE);
      for (const a of [dx, dx - SIZE]) for (const b of [dy, dy - SIZE]) c.drawImage(tile, a, b);
      map.needsUpdate = true;
    }
  });
  return (
    <>
      <spotLight
        ref={light}
        target={target}
        map={texture}
        position={FROM}
        angle={ANGLE}
        penumbra={0.5}
        decay={0}
        intensity={7}
        castShadow
        shadow-mapSize={isLite() ? [1024, 1024] : [2048, 2048]}
        shadow-radius={4}
        shadow-bias={-0.0002}
        shadow-normalBias={0.02}
        shadow-camera-near={10}
        shadow-camera-far={40}
      />
      {/* Cool bounce from the room. */}
      <hemisphereLight color="#b9c6d8" groundColor="#3a2c22" intensity={0.9} />
    </>
  );
}
