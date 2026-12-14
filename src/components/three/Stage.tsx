"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Environment, PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import type { SceneState } from "./SceneMount";

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const id = requestAnimationFrame(onReady);
    return () => cancelAnimationFrame(id);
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
function Camera() {
  return (
    <EffectComposer multisampling={4} enableNormalPass={false}>
      <N8AO aoRadius={0.6} distanceFalloff={0.6} intensity={2} quality="high" denoiseSamples={8} denoiseRadius={10} />
      <Bloom luminanceThreshold={0.92} luminanceSmoothing={0.2} intensity={0.25} mipmapBlur />
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      <Vignette offset={0.28} darkness={0.55} />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.1} />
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
}: SceneState & {
  camera: CanvasProps["camera"];
  children: ReactNode;
  /** Off for scenes whose materials ignore light. */
  room?: boolean;
}) {
  const [dpr, setDpr] = useState(1.75);
  // Slow devices drop the camera effects before they drop resolution.
  const [effects, setEffects] = useState(true);
  return (
    <Canvas
      // Layout size, not the on-screen one, so a reveal that scales the card cannot shrink the picture.
      resize={{ offsetSize: true }}
      dpr={[1, dpr]}
      camera={camera}
      shadows="percentage"
      frameloop={still ? "demand" : active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: room && effects ? THREE.NoToneMapping : THREE.NeutralToneMapping }}
      style={{ touchAction: "pan-y" }}
    >
      <PerformanceMonitor onDecline={() => (effects ? setEffects(false) : setDpr(1))} />
      <Suspense fallback={null}>
        {/* A dim room: one tall window on the left, a soft ceiling bounce, a weak fill behind the viewer. */}
        {/* A real photo studio, captured as an HDRI (Poly Haven, CC0): true reflections on metal, glass and lacquer. */}
        {room && <Environment files="/hdri/studio_1k.hdr" environmentIntensity={0.45} environmentRotation={[0, 1.2, 0]} />}
        {children}
        {room && effects && <Camera />}
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
