"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree, type CanvasProps } from "@react-three/fiber";
import { Environment, PerformanceMonitor } from "@react-three/drei";
import { Bloom, DepthOfField, EffectComposer, N8AO, Noise, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import * as THREE from "three";
import type { SceneState } from "./SceneMount";
import { calm, inTurn, isLite } from "./hooks";

/** Longest stretch of work, in ms, between two pauses that let the page breathe. */
const SLICE = 8;

/** Every texture used in the scene, including those of objects that are still hidden. */
function texturesIn(scene: THREE.Object3D) {
  const found = new Set<THREE.Texture>();
  scene.traverse((o) => {
    const { material } = o as THREE.Mesh;
    for (const m of Array.isArray(material) ? material : material ? [material] : []) {
      for (const v of Object.values(m)) if (v instanceof THREE.Texture && v.image) found.add(v);
    }
  });
  return [...found];
}

/**
 * Hands the whole scene to the graphics card before it is shown: shaders, then textures, then every shape, hidden
 * ones included. Done in small steps while the page rests, so neither the loading nor the first look stutters.
 */
async function prepare(gl: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, composed: boolean, gone: () => boolean) {
  // Shaders differ between drawing to the screen and to the effects buffer: compile the kind that is used.
  const buffer = new THREE.WebGLRenderTarget(8, 8, { type: composed ? THREE.HalfFloatType : THREE.UnsignedByteType });
  const meshes: THREE.Object3D[] = [];
  scene.traverse((o) => (o as THREE.Mesh).isMesh && meshes.push(o));
  async function each<T>(items: T[], work: (item: T) => void) {
    let until = 0;
    for (const item of items) {
      if (performance.now() > until) {
        await calm();
        until = performance.now() + SLICE;
      }
      if (gone()) return;
      work(item);
    }
  }
  const into = (draw: () => void) => {
    const was = gl.getRenderTarget();
    // Shaders for the screen are keyed to it, so only the effects buffer is stood in for.
    gl.setRenderTarget(composed ? buffer : null);
    draw();
    gl.setRenderTarget(was);
  };
  await each(meshes, (mesh) => into(() => gl.compile(mesh, camera, scene)));
  if (!gone()) {
    let compiled: Promise<unknown> | undefined;
    into(() => (compiled = gl.compileAsync(scene, camera)));
    await compiled;
  }
  await each(texturesIn(scene), (t) => gl.initTexture(t));
  // Drawn one by one into a corner of the hidden canvas.
  const shadows = gl.shadowMap.autoUpdate;
  await each(meshes, (mesh) => {
    const before: [THREE.Object3D, boolean][] = [];
    for (const o of meshes) {
      before.push([o, o.visible]);
      o.visible = o === mesh;
    }
    for (let o = mesh.parent; o; o = o.parent) {
      before.push([o, o.visible]);
      o.visible = true;
    }
    const culled = mesh.frustumCulled;
    mesh.frustumCulled = false;
    gl.shadowMap.autoUpdate = false;
    into(() => gl.render(scene, camera));
    gl.shadowMap.autoUpdate = shadows;
    mesh.frustumCulled = culled;
    for (const [o, visible] of before) o.visible = visible;
  });
  buffer.dispose();
}

function Ready({ onReady, composed }: { onReady: () => void; composed: boolean }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let gone = false;
    inTurn(() => prepare(gl, scene, camera, composed, () => gone)).catch(() => {}).then(() => !gone && onReady());
    return () => {
      gone = true;
    };
    // Runs once, after every texture in the Suspense boundary has loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

/** Counts the first drawn frames, so the photograph only fades once the live picture is really there. */
function Shown({ onShown }: { onShown: () => void }) {
  const frames = useRef(0);
  const start = useThree((s) => s.invalidate);
  const mode = useThree((s) => s.frameloop);
  // Scenes that only draw on demand need a first push.
  useEffect(() => start(), [start, mode]);
  useFrame(({ invalidate }) => {
    if (++frames.current < 3) invalidate();
    else if (frames.current === 3) onShown();
  });
  return null;
}

/** Shadows are the dearest part of a frame: slower computers redraw them every third one. */
function Shadows() {
  const n = useRef(0);
  useFrame(({ gl }) => {
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = n.current++ % 3 === 0;
  });
  return null;
}

/**
 * What a real camera adds on top of the render: soft contact shadows where
 * objects meet the desk, a little glow off bright screens, a slight vignette
 * and fine grain. Without these the scene reads as a cartoon.
 */
function Camera({ lens, light }: { lens?: RefObject<THREE.Vector3>; /** Only the cheap part, for slow devices. */ light: boolean }) {
  const focus = useRef<DepthOfFieldEffect>(null);
  useFrame(() => {
    if (lens) focus.current?.target?.copy(lens.current);
  });
  if (light)
    return (
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <SMAA />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        <Vignette offset={0.28} darkness={0.4} />
      </EffectComposer>
    );
  // The lens blur reads the depth buffer, which cannot be resolved from a multisampled one: smooth edges in a pass instead.
  return (
    <EffectComposer multisampling={lens ? 0 : 4} enableNormalPass={false}>
      <N8AO aoRadius={0.6} distanceFalloff={0.6} intensity={lens ? 1.4 : 2} quality={lens ? "medium" : "high"} halfRes={Boolean(lens)} denoiseSamples={lens ? 4 : 8} denoiseRadius={10} />
      {lens ? <DepthOfField ref={focus} target={[0, 0, 0]} worldFocusRange={9} bokehScale={5} resolutionScale={0.5} /> : <></>}
      <Bloom luminanceThreshold={0.92} luminanceSmoothing={0.2} intensity={0.25} mipmapBlur />
      {lens ? <SMAA /> : <></>}
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      <Vignette offset={0.28} darkness={lens ? 0.4 : 0.55} />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={lens ? 0.04 : 0.1} />
    </EffectComposer>
  );
}

/** Shared canvas: daylight room reflections, real shadows, adaptive resolution. */
export function Stage({
  active,
  still,
  onReady,
  camera,
  children,
  room = true,
  lens,
  complete = true,
}: SceneState & {
  /** Point the lens focuses on. Nearer and farther things fall out of focus, as in a photo. */
  lens?: RefObject<THREE.Vector3>;
  /** False while the scene is still adding objects. */
  complete?: boolean;
  camera: CanvasProps["camera"];
  children: ReactNode;
  /** Off for scenes whose materials ignore light. */
  room?: boolean;
}) {
  const [lite] = useState(isLite);
  const [dpr, setDpr] = useState(lite ? 1 : 1.75);
  // Slow devices drop the camera effects before they drop resolution.
  const [effects, setEffects] = useState(!lite);
  // Scenes with a lens always draw through the composer: leaving it would recompile every shader mid-scroll.
  const composed = room && !lite && (effects || Boolean(lens));
  const [prepared, setPrepared] = useState(false);
  return (
    <Canvas
      // Layout size, not the on-screen one, so a reveal that scales the card cannot shrink the picture.
      resize={{ offsetSize: true }}
      dpr={[Math.min(1, dpr), dpr]}
      camera={camera}
      shadows="percentage"
      frameloop={!prepared ? "never" : still ? "demand" : active ? "always" : "never"}
      gl={{ antialias: lite || !lens, alpha: true, powerPreference: "high-performance", toneMapping: composed ? THREE.NoToneMapping : THREE.NeutralToneMapping }}
      style={{ touchAction: "pan-y" }}
    >
      <PerformanceMonitor bounds={(hz) => (lite ? [28, 55] : lens ? [34, 58] : hz > 100 ? [60, 100] : [40, 60])} onDecline={() => (effects ? setEffects(false) : setDpr((d) => (d > 1 ? 1 : 0.8)))} />
      <Suspense fallback={null}>
        {/* A dim room: one tall window on the left, a soft ceiling bounce, a weak fill behind the viewer. */}
        {/* A real photo studio, captured as an HDRI (Poly Haven, CC0): true reflections on metal, glass and lacquer. */}
        {room && <Environment files="/hdri/studio_512.hdr" environmentIntensity={0.45} environmentRotation={[0, 1.2, 0]} />}
        {children}
        {composed && <Camera lens={lens} light={!effects} />}
        {lite && <Shadows />}
        {complete && <Ready onReady={() => setPrepared(true)} composed={composed} />}
        {prepared && <Shown onShown={onReady} />}
      </Suspense>
    </Canvas>
  );
}
