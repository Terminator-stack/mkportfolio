"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree, type CanvasProps } from "@react-three/fiber";
import { Environment, PerformanceMonitor } from "@react-three/drei";
import { Bloom, DepthOfField, EffectComposer, N8AO, Noise, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import * as THREE from "three";
import type { SceneState } from "./SceneMount";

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

/** Draws everything once, hidden or out of view, into a tiny buffer, so the graphics card has it all before the scroll starts. */
function warmUp(gl: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
  const before: [THREE.Object3D, boolean, boolean][] = [];
  scene.traverse((o) => {
    before.push([o, o.visible, o.frustumCulled]);
    o.visible = true;
    o.frustumCulled = false;
  });
  const buffer = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType });
  gl.setRenderTarget(buffer);
  gl.render(scene, camera);
  gl.setRenderTarget(null);
  buffer.dispose();
  for (const [o, visible, culled] of before) {
    o.visible = visible;
    o.frustumCulled = culled;
  }
}

function Ready({ onReady, composed, warm }: { onReady: () => void; composed: boolean; warm: boolean }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let id = 0;
    let gone = false;
    const queue = texturesIn(scene);
    // Compile every shader and upload every texture before the scene is shown, so it does not stutter
    // the first time something comes into view. A few at a time keeps the page itself smooth.
    const upload = () => {
      if (gone) return;
      const until = performance.now() + 10;
      while (queue.length && performance.now() < until) gl.initTexture(queue.pop()!);
      const more = queue.length > 0;
      if (!more && warm) warmUp(gl, scene, camera);
      id = requestAnimationFrame(more ? upload : onReady);
    };
    // Shaders differ between drawing to the screen and to the effects buffer: compile the kind that is used.
    const buffer = composed ? new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }) : null;
    gl.setRenderTarget(buffer);
    const compiled = gl.compileAsync(scene, camera);
    gl.setRenderTarget(null);
    compiled.then(upload, upload).finally(() => buffer?.dispose());
    return () => {
      gone = true;
      cancelAnimationFrame(id);
    };
    // Runs once, after every texture in the Suspense boundary has loaded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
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
}: SceneState & {
  /** Point the lens focuses on. Nearer and farther things fall out of focus, as in a photo. */
  lens?: RefObject<THREE.Vector3>;
  camera: CanvasProps["camera"];
  children: ReactNode;
  /** Off for scenes whose materials ignore light. */
  room?: boolean;
}) {
  const [dpr, setDpr] = useState(1.75);
  // Slow devices drop the camera effects before they drop resolution.
  const [effects, setEffects] = useState(true);
  // Scenes with a lens always draw through the composer: leaving it would recompile every shader mid-scroll.
  const composed = room && (effects || Boolean(lens));
  return (
    <Canvas
      // Layout size, not the on-screen one, so a reveal that scales the card cannot shrink the picture.
      resize={{ offsetSize: true }}
      dpr={[Math.min(1, dpr), dpr]}
      camera={camera}
      shadows="percentage"
      frameloop={still ? "demand" : active ? "always" : "never"}
      gl={{ antialias: !lens, alpha: true, powerPreference: "high-performance", toneMapping: composed ? THREE.NoToneMapping : THREE.NeutralToneMapping }}
      style={{ touchAction: "pan-y" }}
    >
      <PerformanceMonitor bounds={(hz) => (lens ? [34, 58] : hz > 100 ? [60, 100] : [40, 60])} onDecline={() => (effects ? setEffects(false) : setDpr((d) => (d > 1 || !lens ? 1 : 0.85)))} />
      <Suspense fallback={null}>
        {/* A dim room: one tall window on the left, a soft ceiling bounce, a weak fill behind the viewer. */}
        {/* A real photo studio, captured as an HDRI (Poly Haven, CC0): true reflections on metal, glass and lacquer. */}
        {room && <Environment files="/hdri/studio_512.hdr" environmentIntensity={0.45} environmentRotation={[0, 1.2, 0]} />}
        {children}
        {composed && <Camera lens={lens} light={!effects} />}
        <Ready onReady={onReady} composed={composed} warm={Boolean(lens)} />
      </Suspense>
    </Canvas>
  );
}
