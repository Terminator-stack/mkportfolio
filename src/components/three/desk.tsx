"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { useTexture } from "./textures";
import { isLite } from "./hooks";

export type Focus = RefObject<THREE.Vector3>;

const WOOD_SIZE = 9; // one repeat of the scanned veneer, in scene units (about 90 cm)

/** Tiles the veneer maps across the 40 × 30 desktop. */
function tileWood(map: THREE.Texture, normal: THREE.Texture, rough: THREE.Texture) {
  for (const t of [map, normal, rough]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(40 / WOOD_SIZE, 30 / WOOD_SIZE);
    t.anisotropy = 8;
  }
  map.colorSpace = THREE.SRGBColorSpace;
  return [map, normal, rough] as const;
}

/** Keeps the grain fixed to the world while the desk plane follows the camera sideways. */
function slideWood(maps: readonly THREE.Texture[], x: number) {
  for (const t of maps) t.offset.x = (x / 40) * t.repeat.x;
}

/** Scanned black-walnut veneer (Poly Haven, CC0): real colour, grain relief and sheen. The far desk falls into the dark. */
export function Desk({ focus, fade = [5, 10] }: { focus?: Focus; fade?: [number, number] }) {
  const [near, far] = fade;
  const [map, normalMap, roughnessMap] = useTexture([
    "/textures/walnut_diffuse_2k.webp",
    "/textures/walnut_nor_gl_1k.webp",
    "/textures/walnut_rough_1k.webp",
  ]);
  const maps = useMemo(() => tileWood(map, normalMap, roughnessMap), [map, normalMap, roughnessMap]);
  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      map: maps[0],
      // The scan is lit flat; this tints it to the deep brown of oiled walnut.
      color: new THREE.Color("#7a5b45"),
      normalMap: maps[1],
      normalScale: new THREE.Vector2(0.6, 0.6),
      roughnessMap: maps[2],
      roughness: 0.9,
      // Oiled finish: a thin, soft lacquer layer over the grain.
      clearcoat: 0.35,
      clearcoatRoughness: 0.38,
      transparent: true,
    });
    const uniforms = {
      uFocus: { value: new THREE.Vector3() },
      uFade: { value: new THREE.Vector2(near, far) },
    };
    m.userData.uniforms = uniforms;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWorld;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWorld=(modelMatrix*vec4(position,1.)).xyz;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWorld; uniform vec3 uFocus; uniform vec2 uFade;")
        .replace("#include <opaque_fragment>", "#include <opaque_fragment>\ngl_FragColor.a*=1.-smoothstep(uFade.x,uFade.y,length((vWorld.xz-uFocus.xz)*vec2(.8,1.)));");
    };
    return m;
  }, [maps, near, far]);
  const ref = useRef<THREE.Mesh>(null);
  useEffect(() => () => material.dispose(), [material]);
  useFrame(() => {
    if (!focus || !ref.current) return;
    const { uFocus } = (ref.current.material as THREE.Material).userData.uniforms;
    uFocus.value.copy(focus.current);
    ref.current.position.x = focus.current.x;
    // The plank follows the camera, so slide the grain back to keep it fixed to the world.
    slideWood(maps, focus.current.x);
  });
  return (
    <mesh ref={ref} rotation-x={-Math.PI / 2} material={material} receiveShadow>
      <planeGeometry args={[40, 30]} />
    </mesh>
  );
}

const SUN = new THREE.Vector3(-6, 7, -3.6);
const TEXEL = 14 / 2048;

/** Late daylight through a window behind the desk; the frame casts soft bars over the wood. */
/** Sun colour through a day: soft morning, clean midday, golden evening. */
const DAY = [new THREE.Color("#ffd6ad"), new THREE.Color("#fff3e2"), new THREE.Color("#ffb070")];
const tint = new THREE.Color();

export function WindowLight({ focus, panes = 5, from = 0, day }: { focus?: Focus; panes?: number; from?: number; day?: RefObject<number> }) {
  const light = useRef<THREE.DirectionalLight>(null);
  const sky = useRef<THREE.AmbientLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => {
    const l = light.current;
    if (!l) return;
    // Snapped to the shadow grid so edges do not crawl while the camera travels.
    const x = focus ? Math.round(focus.current.x / TEXEL) * TEXEL : 0;
    if (day) {
      // The sun crosses the window as the project moves from brief to launch: the shadows swing and warm.
      const d = THREE.MathUtils.clamp(day.current, 0, 1);
      const k = d * 2;
      tint.copy(DAY[Math.min(1, Math.floor(k))]).lerp(DAY[Math.min(2, Math.floor(k) + 1)], k % 1);
      l.color.copy(tint);
      l.intensity = 3.3 + Math.sin(d * Math.PI) * 0.7;
      l.position.set(SUN.x + x - 3 + d * 6, SUN.y - Math.abs(d - 0.5) * 2.4, SUN.z);
      sky.current?.color.setRGB(0.78 + d * 0.08, 0.83 - d * 0.04, 0.9 - d * 0.14);
    } else l.position.set(SUN.x + x, SUN.y, SUN.z);
    target.position.set(x, 0, 0);
    target.updateMatrixWorld();
  });
  return (
    <>
      <directionalLight
        ref={light}
        target={target}
        color="#ffecd2"
        intensity={3.6}
        castShadow
        shadow-mapSize={isLite() ? [1024, 1024] : [2048, 2048]}
        shadow-radius={5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 0.1, 24]} />
      </directionalLight>
      <ambientLight ref={sky} color="#cdd6e0" intensity={0.5} />
      {/* Window frame: seen only by the light. */}
      {Array.from({ length: panes }, (_, i) => (
        <mesh key={i} position={[from + (i - 2) * 3.1 - 3, 4.5, -1.9]} castShadow>
          <boxGeometry args={[0.2, 10, 0.08]} />
          <meshBasicMaterial colorWrite={false} depthWrite={false} />
        </mesh>
      ))}
      {[1.5, 5.2].map((y) => (
        <mesh key={y} position={[from + ((panes - 5) * 3.1) / 2 - 3, y, -1.9]} castShadow>
          <boxGeometry args={[panes * 3.1 + 6, 0.2, 0.08]} />
          <meshBasicMaterial colorWrite={false} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}

/** Sheet of paper lying on the desk with one corner lifting slightly. */
export function Paper({ map, w = 2.3, h = 3.26, lift = 0.1, ...props }: { map?: THREE.Texture; w?: number; h?: number; lift?: number } & ThreeElements["group"]) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(w, h, 20, 28);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / w + 0.5;
      const v = p.getY(i) / h + 0.5;
      const corner = Math.max(0, u + (1 - v) - 1.45) / 0.55;
      p.setZ(i, corner * corner * lift + Math.sin(u * 5 + v * 3) * 0.004);
    }
    g.computeVertexNormals();
    return g;
  }, [w, h, lift]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <group {...props}>
      <mesh geometry={geometry} rotation-x={-Math.PI / 2} position-y={0.012} castShadow receiveShadow>
        <meshStandardMaterial map={map} color="#f3efe6" roughness={0.92} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
