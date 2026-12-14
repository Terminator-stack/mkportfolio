"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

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
    "/textures/walnut_diffuse_2k.jpg",
    "/textures/walnut_nor_gl_1k.jpg",
    "/textures/walnut_rough_1k.jpg",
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
export function WindowLight({ focus, panes = 5, from = 0 }: { focus?: Focus; panes?: number; from?: number }) {
  const light = useRef<THREE.DirectionalLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  useFrame(() => {
    const l = light.current;
    if (!l) return;
    // Snapped to the shadow grid so edges do not crawl while the camera travels.
    const x = focus ? Math.round(focus.current.x / TEXEL) * TEXEL : 0;
    l.position.set(SUN.x + x, SUN.y, SUN.z);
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
        shadow-mapSize={[2048, 2048]}
        shadow-radius={5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 0.1, 24]} />
      </directionalLight>
      <ambientLight color="#cdd6e0" intensity={0.5} />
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

export function Pencil({ color = "#2f5d3a", ...props }: { color?: string } & ThreeElements["group"]) {
  return (
    <group {...props}>
      <group rotation-z={Math.PI / 2} position-y={0.045}>
        <mesh castShadow>
          <cylinderGeometry args={[0.042, 0.042, 1.5, 6]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
        <mesh position-y={0.84} castShadow>
          <cylinderGeometry args={[0.012, 0.04, 0.18, 12]} />
          <meshStandardMaterial color="#d9b48a" roughness={0.8} />
        </mesh>
        <mesh position-y={0.95}>
          <coneGeometry args={[0.012, 0.045, 10]} />
          <meshStandardMaterial color="#26262a" roughness={0.5} />
        </mesh>
        <mesh position-y={-0.79}>
          <cylinderGeometry args={[0.043, 0.043, 0.09, 16]} />
          <meshStandardMaterial color="#b9a77b" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position-y={-0.875}>
          <cylinderGeometry args={[0.038, 0.04, 0.09, 16]} />
          <meshStandardMaterial color="#b56a62" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

/** Stoneware mug with coffee. */
export function Mug(props: ThreeElements["group"]) {
  const profile = useMemo(
    () =>
      [
        [0, 0], [0.33, 0], [0.38, 0.03], [0.41, 0.12], [0.425, 0.5], [0.43, 0.94], [0.418, 0.965],
        [0.4, 0.95], [0.395, 0.5], [0.375, 0.12], [0.33, 0.08], [0, 0.08],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  );
  return (
    <group {...props}>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[profile, 64]} />
        <meshPhysicalMaterial color="#d8d2c4" roughness={0.38} clearcoat={0.9} clearcoatRoughness={0.12} side={THREE.DoubleSide} />
      </mesh>
      <mesh position-y={0.8} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.4, 48]} />
        <meshPhysicalMaterial color="#1c0d06" roughness={0.05} clearcoat={1} />
      </mesh>
      <mesh position={[0.42, 0.5, 0]} rotation-z={-Math.PI / 2} castShadow>
        <torusGeometry args={[0.24, 0.048, 14, 32, Math.PI]} />
        <meshPhysicalMaterial color="#d8d2c4" roughness={0.38} clearcoat={0.9} clearcoatRoughness={0.12} />
      </mesh>
    </group>
  );
}

/** Closed cloth notebook with an elastic band. */
export function Notebook({ color = "#22322a", ...props }: { color?: string } & ThreeElements["group"]) {
  return (
    <group {...props}>
      <RoundedBox args={[1.56, 0.15, 2.24]} radius={0.02} position={[0.01, 0.1, 0]} castShadow>
        <meshStandardMaterial color="#e9e3d3" roughness={0.95} />
      </RoundedBox>
      {[0.015, 0.185].map((y) => (
        <RoundedBox key={y} args={[1.62, 0.03, 2.32]} radius={0.014} position-y={y} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.85} />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.03, 0.2, 2.32]} radius={0.014} position={[-0.8, 0.1, 0]} castShadow>
        <meshStandardMaterial color={color} roughness={0.85} />
      </RoundedBox>
      <mesh position={[0.58, 0.203, 0]}>
        <boxGeometry args={[0.07, 0.008, 2.33]} />
        <meshStandardMaterial color="#111" roughness={0.9} />
      </mesh>
    </group>
  );
}
