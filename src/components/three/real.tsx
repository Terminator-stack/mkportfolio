"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { lightGlass } from "./glass";

/*
 * Real objects: photoscans and detailed PBR models, replacing shapes built in code.
 * Sources and licences: public/models/CREDITS.md and /privacy#credits.
 */

const FILES = {
  macbook: "/models/macbook.glb",
  iphone: "/models/iphone.glb",
  cup: "/models/coffee_cup.glb",
  ipad: "/models/ipad/scene.gltf",
  padlock: "/models/padlock/scene.gltf",
  lamp: "/models/desk_lamp/scene.gltf",
  frame: "/models/picture_frame/scene.gltf",
  stationery: "/models/stationery/scene.gltf",
  notebook: "/models/notebook/scene.gltf",
  camera: "/models/camera/scene.gltf",
  clipboard: "/models/clipboard/scene.gltf",
  watch: "/models/digital_wrist_watch/scene.gltf",
  compass: "/models/seadogs_compass/scene.gltf",
  magnifier: "/models/magnifying_glass_01/scene.gltf",
} as const;
type Model = keyof typeof FILES;

const isMesh = (o: THREE.Object3D): o is THREE.Mesh => (o as THREE.Mesh).isMesh;

type Options = { part?: string; ground?: boolean };

/** A private copy of a model (or of one named part), centred and standing on y = 0. */
function copyOf(scene: THREE.Object3D, { part, ground = true }: Options = {}) {
  const copy = ((part && scene.getObjectByName(part)) || scene).clone(true);
  const holder = new THREE.Group();
  holder.add(copy);
  copy.traverse((o) => {
    if (isMesh(o)) o.castShadow = o.receiveShadow = true;
  });
  lightGlass(copy);
  if (ground) {
    const box = new THREE.Box3().setFromObject(holder);
    const c = box.getCenter(new THREE.Vector3());
    copy.position.sub(new THREE.Vector3(c.x, box.min.y, c.z));
  }
  holder.updateMatrixWorld(true);
  return holder;
}

function useModel(name: Model, { part, ground }: Options = {}) {
  const { scene } = useGLTF(FILES[name]);
  return useMemo(() => copyOf(scene, { part, ground }), [scene, part, ground]);
}

/** Gives a flat panel fresh UVs, cropped like CSS `object-cover` and pinned to the top. */
function facePanel(mesh: THREE.Mesh, right: THREE.Vector3, texAspect?: number) {
  const g = mesh.geometry.clone();
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  const pts = Array.from({ length: pos.count }, (_, i) => v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld).clone());
  const box = new THREE.Box3().setFromPoints(pts);
  const size = box.getSize(new THREE.Vector3());
  const along = pts.map((p) => p.dot(right));
  const lo = Math.min(...along);
  const width = Math.max(...along) - lo;
  // The panel leans back, so its true height is longer than its rise.
  const back = Math.abs(right.x) > 0.5 ? size.z : size.x;
  const aspect = width / Math.hypot(size.y, back);
  const su = texAspect ? Math.min(1, aspect / texAspect) : 1;
  const sv = texAspect ? Math.min(1, texAspect / aspect) : 1;
  const uv = new Float32Array(pos.count * 2);
  pts.forEach((p, i) => {
    uv[i * 2] = 0.5 + ((along[i] - lo) / width - 0.5) * su;
    uv[i * 2 + 1] = 1 - ((box.max.y - p.y) / size.y) * sv;
  });
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  mesh.geometry = g;
  return aspect;
}

/** A lit display under glass: the picture glows and the room still reflects in it. */
export function displayMaterial() {
  return new THREE.MeshPhysicalMaterial({ color: "#020202", emissive: "#ffffff", emissiveIntensity: 0.9, envMapIntensity: 0.35, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04 });
}

const SILVER = new THREE.Color("#c9cbce");

/**
 * MacBook Pro with a working hinge. The lid opens when it mounts.
 * `scroll` slowly pans a tall full-page capture up and down the screen.
 */
export function RealLaptop({
  screen,
  screenAspect = 1.6,
  scroll = false,
  still = false,
  lid,
  ...props
}: { screen: THREE.Texture; screenAspect?: number; scroll?: boolean; still?: boolean; /** How far the lid is open, 0..1. Opens by itself when left out. */ lid?: () => number } & ThreeElements["group"]) {
  const { scene } = useGLTF(FILES.macbook);
  const age = useRef(0);
  // Copy and edits happen together, so a repeated memo run can never mix two copies.
  const parts = useMemo(() => {
    const object = copyOf(scene, { ground: false });
    // The file is Space Black, which vanishes on a dark desk: anodise it silver.
    object.traverse((o) => {
      if (!isMesh(o)) return;
      const m = o.material as THREE.MeshStandardMaterial;
      if (!m.userData.spaceBlack) return;
      const silver = m.clone();
      silver.userData = {};
      silver.color.copy(SILVER);
      silver.roughness = 0.36;
      silver.envMapIntensity = 1.7;
      o.material = silver;
    });
    const display = object.getObjectByName("Screen") as THREE.Mesh;
    const aspect = facePanel(display, new THREE.Vector3(1, 0, 0), scroll ? undefined : screenAspect);
    const material = displayMaterial();
    display.material = material;
    display.castShadow = false;
    return { object, lid: object.getObjectByName("LidPivot")!, material, aspect };
  }, [scene, scroll, screenAspect]);
  // Changed every frame, so kept in a ref.
  const rig = useRef<typeof parts>(null);
  useEffect(() => {
    rig.current = parts;
    rig.current.material.emissiveMap = screen;
    rig.current.material.needsUpdate = true;
  }, [parts, screen]);
  useFrame(({ clock }, delta) => {
    const r = rig.current;
    if (!r) return;
    age.current += Math.min(delta, 0.1);
    const open = still ? 1 : lid ? lid() : THREE.MathUtils.smootherstep(age.current, 0.1, 1.9);
    r.lid.rotation.x = (1 - open) * 1.94;
    r.material.emissiveIntensity = 0.9 * THREE.MathUtils.smoothstep(open, 0.35, 0.85);
    const map = r.material.emissiveMap;
    if (scroll && map) {
      const visible = Math.min(1, screenAspect / r.aspect);
      // Hold at the top, glide to the bottom, hold, glide back.
      const t = still ? 0 : (clock.elapsedTime % 24) / 24;
      const p = THREE.MathUtils.smootherstep(t, 0.12, 0.5) - THREE.MathUtils.smootherstep(t, 0.62, 1);
      map.repeat.set(1, visible);
      map.offset.set(0, (1 - visible) * (1 - p));
    }
  });
  return (
    <group {...props}>
      {/* Modelled in centimetres, resting 1.07 cm below its origin. */}
      <primitive object={parts.object} scale={0.096} position-y={0.103} />
    </group>
  );
}

const BULB = "desk_lamp_arm_01_light";

/** Scanned spring-arm lamp, clamped to the desk. It warms up when the page opens; a click turns it off and on. */
export function RealLamp({ still, power = 1, ...props }: { still: boolean; power?: number } & ThreeElements["group"]) {
  const [on, setOn] = useState(true);
  const age = useRef(0);
  const glow = useRef(still ? 1 : 0);
  const light = useRef<THREE.SpotLight>(null);
  const { scene } = useGLTF(FILES.lamp);
  const { object, bulbMaterial } = useMemo(() => {
    const object = copyOf(scene, { ground: false });
    let found: THREE.MeshStandardMaterial | undefined;
    object.traverse((o) => {
      if (!isMesh(o)) return;
      const m = (o.material as THREE.MeshStandardMaterial).clone();
      if (m.name === BULB) {
        m.emissive.set("#ffc27a");
        m.emissiveMap = null;
        found = m;
      } else {
        // The scan is safety orange; repaint only the saturated paint graphite and leave bare metal alone.
        m.onBeforeCompile = (s) => {
          s.fragmentShader = s.fragmentShader.replace(
            "#include <map_fragment>",
            `#include <map_fragment>
            { float hi=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)), lo=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
              float paint=smoothstep(.45,.75,(hi-lo)/max(hi,.001));
              diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.4,.4,.2)))*.11+.012,paint); }`,
          );
        };
      }
      o.material = m;
    });
    return { object, bulbMaterial: found };
  }, [scene]);
  const bulb = useRef<THREE.MeshStandardMaterial>(null);
  useEffect(() => {
    bulb.current = bulbMaterial ?? null;
  }, [bulbMaterial]);
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(-1.45, 0, 0.95);
    return o;
  }, []);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    age.current += dt;
    const t = age.current;
    const lit = on && (still || (t > 1.1 && !(t > 1.2 && t < 1.32)));
    glow.current = still ? Number(lit) : THREE.MathUtils.damp(glow.current, Number(lit), lit ? 7 : 12, dt);
    if (light.current) light.current.intensity = 70 * glow.current * power;
    if (bulb.current) bulb.current.emissiveIntensity = 4 * glow.current;
  });
  return (
    <group
      {...props}
      onClick={(e) => {
        e.stopPropagation();
        setOn((v) => !v);
      }}
    >
      <primitive object={object} scale={4.4} rotation-y={Math.PI / 2} />
      <spotLight ref={light} position={[-0.85, 2.7, 0.05]} target={target} color="#ffb765" angle={0.78} penumbra={1} distance={9} decay={2} intensity={0} />
      <primitive object={target} />
    </group>
  );
}

/** Black wooden photo frame with `map` behind its glass. */
export function RealFrame({ map, ...props }: { map: THREE.Texture } & ThreeElements["group"]) {
  const { scene } = useGLTF(FILES.frame);
  const { object, art } = useMemo(() => {
    const object = copyOf(scene);
    const art = new THREE.MeshStandardMaterial({ emissive: "#ffffff", emissiveIntensity: 0.3, roughness: 0.5, map, emissiveMap: map });
    object.traverse((m) => {
      if (!isMesh(m)) return;
      const { name } = m.material as THREE.Material;
      if (name.endsWith("_artwork")) {
        // The frame faces +x, so the viewer's right is -z.
        facePanel(m, new THREE.Vector3(0, 0, -1));
        m.material = art;
      } else if (name.endsWith("_glass")) {
        m.material = new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.12, roughness: 0.04, clearcoat: 1, depthWrite: false });
        m.castShadow = false;
      }
    });
    return { object, art };
  }, [scene, map]);
  useEffect(() => () => art.dispose(), [art]);
  return (
    <group {...props}>
      <primitive object={object} scale={13.5} rotation-y={-Math.PI / 2} />
    </group>
  );
}

/** Any other model, at real size unless `size` says otherwise. */
export function Real({ name, part, size = 1, ...props }: { name: Model; part?: string; size?: number } & Omit<ThreeElements["group"], "name">) {
  const object = useModel(name, { part });
  return (
    <group {...props}>
      <primitive object={object} scale={10 * size} />
    </group>
  );
}

/** Cup of coffee on its saucer. */
export const CoffeeCup = (props: Omit<ThreeElements["group"], "name">) => <Real {...props} name="cup" size={0.72} />;

/** Pens and pencils from one scanned set; they lie along x. */
export const Pen = ({ kind = "pencil_new_a", ...props }: { kind?: "pencil_new_a" | "pencil_new_b" | "pencil_used" | "pen_fancy" | "pen_blue" | "pencilcup" | "eraser" } & Omit<ThreeElements["group"], "name">) => (
  <Real {...props} name="stationery" part={`stationery_supplies_${kind}`} />
);

/** Leather notebook with a brass snap. */
export const LeatherNotebook = (props: Omit<ThreeElements["group"], "name">) => <Real {...props} name="notebook" part="binder_notebook_closed" />;

/** The body of the phone or tablet, lying face up. Screens are placed on top by `devices.tsx`. */
export function PhoneBody() {
  const object = useModel("iphone", { ground: false });
  return <primitive object={object} scale={11} position={[0, -0.825, 0.0097]} />;
}
export function TabletBody() {
  const object = useModel("ipad");
  return <primitive object={object} scale={11.4} rotation-y={Math.PI / 2} />;
}
