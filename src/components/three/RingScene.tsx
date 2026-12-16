"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Stage } from "./Stage";
import type { SceneState } from "./SceneMount";
import { crisp, lean } from "./devices";
import { curvedPlane, makeScreenMaterial, type ScreenMaterial } from "./screenMaterial";
import { pointer } from "./hooks";

const R = 4.25;
const PW = 3.05;
const PH = PW / 1.6;
const TAN = Math.tan((34 / 2) * (Math.PI / 180));

interface RingProps {
  covers: string[];
  /** Unbounded position; whole numbers are panels. */
  index: number;
  /** Extra position while the visitor is dragging. */
  drag: RefObject<number>;
  onPick: (panel: number) => void;
}

function Ring({ covers, index, drag, onPick, still }: RingProps & { still: boolean }) {
  const n = covers.length;
  const step = (Math.PI * 2) / n;
  const group = useRef<THREE.Group>(null);
  const spin = useRef(index - (still ? 0 : 2.5));
  const invalidate = useThree((s) => s.invalidate);
  const textures = useTexture(covers.map(lean), crisp);
  const geometry = useMemo(() => curvedPlane(PW, PH, R), []);
  const materials = useMemo(() => textures.map((t) => [makeScreenMaterial(t), makeScreenMaterial(t, true)]), [textures]);
  useEffect(() => () => materials.flat().forEach((m) => m.dispose()), [materials]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => invalidate(), [index, invalidate]);

  useFrame(({ camera, size }, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.1);
    spin.current = still
      ? index + drag.current
      : THREE.MathUtils.damp(spin.current, index + drag.current, 4.5, dt);
    g.rotation.y = -spin.current * step;

    const distance = Math.max(5.6, (PW * 1.16) / (2 * TAN * (size.width / size.height)));
    const px = still ? 0 : pointer.x;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px * 0.55, 3, dt);
    camera.position.y = 0.55;
    camera.position.z = R + distance;
    camera.lookAt(0, -0.22, R);

    g.children.forEach((panel, i) => {
      const facing = Math.cos(i * step + g.rotation.y);
      const focus = THREE.MathUtils.smoothstep(facing, 0.9, 0.995);
      const lit = 0.1 + 0.9 * THREE.MathUtils.smoothstep(facing, 0.1, 0.98);
      panel.children.forEach((child) => {
        const u = ((child as THREE.Mesh).material as unknown as ScreenMaterial).uniforms;
        u.uLight.value = lit;
        u.uFocus.value = focus;
      });
      const z = focus * 0.22;
      panel.position.set(Math.sin(i * step) * (R + z), 0.1, Math.cos(i * step) * (R + z));
    });
  });

  return (
    <group ref={group}>
      {materials.map(([screen, mirror], i) => (
        <group key={covers[i]} rotation-y={i * step}>
          <mesh
            geometry={geometry}
            material={screen}
            onClick={(e) => {
              e.stopPropagation();
              if (e.delta < 8) onPick(i);
            }}
          />
          <mesh geometry={geometry} material={mirror} scale-y={-1} position-y={-PH - 0.08} raycast={() => null} />
        </group>
      ))}
    </group>
  );
}

export default function RingScene({ covers, index, drag, onPick, ...state }: SceneState & RingProps) {
  return (
    <Stage {...state} room={false} camera={{ position: [0, 0.55, 10.5], fov: 34 }}>
      <Ring covers={covers} index={index} drag={drag} onPick={onPick} still={state.still} />
    </Stage>
  );
}
