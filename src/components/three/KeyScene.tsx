"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Stage } from "./Stage";
import type { SceneState } from "./SceneMount";
import { Desk, WindowLight } from "./desk";
import { frameShot } from "./framing";
import { pointer } from "./hooks";
import { capGeometry } from "./KeyboardScene";
import { useDrawing } from "./papers";

const { damp } = THREE.MathUtils;
const WIDE = 3.28;

function drawLegend(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = "#12190a";
  c.textBaseline = "middle";
  c.font = `800 ${h * 0.36}px ${getComputedStyle(document.body).fontFamily}`;
  c.fillText("Let’s talk", w * 0.07, h * 0.52);
  // Return arrow
  c.strokeStyle = "#12190a";
  c.lineWidth = h * 0.055;
  c.lineCap = c.lineJoin = "round";
  c.beginPath();
  c.moveTo(w * 0.92, h * 0.34);
  c.lineTo(w * 0.92, h * 0.58);
  c.lineTo(w * 0.79, h * 0.58);
  c.moveTo(w * 0.825, h * 0.47);
  c.lineTo(w * 0.79, h * 0.58);
  c.lineTo(w * 0.825, h * 0.69);
  c.stroke();
}

/** The blank keys around the return key, as column and row offsets. */
const BLANKS: [number, number][] = [-1, 0, 1].flatMap((z) => [-3, -2, -1, 0, 1].map((x): [number, number] => [x, z])).filter(([x, z]) => z !== 0 || x < -1);

function Board({ held, onPress, still }: { held: boolean; onPress: () => void; still: boolean }) {
  const key = useRef<THREE.Group>(null);
  const sway = useRef(0);
  const down = useRef(0);
  const own = useRef(false);
  const t = useRef(0);
  const legend = useDrawing(drawLegend, 1024, 320);
  const small = useMemo(() => capGeometry(), []);
  const wide = useMemo(() => capGeometry(WIDE), []);
  useEffect(
    () => () => {
      small.dispose();
      wide.dispose();
    },
    [small, wide],
  );
  useFrame(({ camera, size }, delta) => {
    const dt = Math.min(delta, 0.1);
    t.current += dt;
    const nudge = !still && t.current % 4.5 > 4.28;
    const press = held || own.current || nudge;
    down.current = still ? Number(held) : damp(down.current, press ? 1 : 0, press ? 26 : 13, dt);
    if (key.current) key.current.position.y = 0.44 - down.current * 0.14;
    sway.current = still ? 0 : damp(sway.current, pointer.x * 0.1 + Math.sin(t.current * 0.3) * 0.03, 3, dt);
    const a = -0.32 + sway.current;
    frameShot(camera, size, { at: [0.35, 0.25, 0.05], eye: [Math.sin(a), 0.95, Math.cos(a)], span: 4.5, tall: 2.5 });
  });
  return (
    <>
      <RoundedBox args={[6.4, 0.2, 3.62]} radius={0.09} smoothness={5} position={[-0.45, 0.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#8d8f90" metalness={0.9} roughness={0.38} />
      </RoundedBox>
      <mesh position={[-0.45, 0.206, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[6.2, 3.42]} />
        <meshStandardMaterial color="#0c0d0e" roughness={0.9} />
      </mesh>
      {BLANKS.map(([x, z]) => (
        <mesh key={`${x}:${z}`} geometry={small} position={[x * 1.12 + 0.57, 0.44, z * 1.12]} castShadow receiveShadow>
          <meshStandardMaterial color="#232628" roughness={0.62} />
        </mesh>
      ))}
      <group
        ref={key}
        position={[0.57, 0.44, 0]}
        onClick={onPress}
        onPointerOver={() => {
          own.current = true;
        }}
        onPointerOut={() => {
          own.current = false;
        }}
      >
        <mesh geometry={wide} castShadow receiveShadow>
          <meshStandardMaterial color="#86c80a" roughness={0.5} />
        </mesh>
        <mesh position-y={0.2315} rotation-x={-Math.PI / 2} raycast={() => null}>
          <planeGeometry args={[2.7, 0.84]} />
          <meshStandardMaterial map={legend} transparent roughness={0.6} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
      </group>
    </>
  );
}

/** Close-up of a keyboard whose return key says "Let's talk". `held` presses it from outside. */
export default function KeyScene({ active, still, onReady, held, onPress }: SceneState & { held: boolean; onPress: () => void }) {
  return (
    <Stage shadowsEvery={4} active={active} still={still} onReady={onReady} camera={{ position: [0, 6, 6], fov: 28, near: 0.5, far: 60 }}>
      <WindowLight />
      <Desk fade={[4, 8]} />
      <Board held={held} onPress={onPress} still={still} />
    </Stage>
  );
}
