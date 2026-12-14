"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import * as THREE from "three";

/** Photoscanned props from Poly Haven (CC0), re-packed as meshopt GLBs in /public/models. */
export type ScanName =
  | "potted_plant_04"
  | "alarm_clock_01"
  | "round_spectacles";

/** Scene units are decimetres; the scans are in metres. */
const METRES = 10;

/** A real, scanned object standing on the desk. It casts and receives shadows like everything else. */
export function Scanned({ name, size = 1, ...props }: { name: ScanName; size?: number } & ThreeElements["group"]) {
  const { scene } = useGLTF(`/models/${name}.glb`);
  const [object, lift] = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    // Scans are not always modelled from their base: stand each one on the desk.
    const box = new THREE.Box3().setFromObject(copy);
    return [copy, -box.min.y] as const;
  }, [scene]);
  return (
    <group {...props}>
      <primitive object={object} scale={METRES * size} position-y={lift * METRES * size} />
    </group>
  );
}

export function preloadScans(names: ScanName[]) {
  names.forEach((n) => useGLTF.preload(`/models/${n}.glb`));
}
