import * as THREE from "three";

/**
 * Swaps refracting glass for a clear, reflective pane. Refraction makes three.js draw the whole scene
 * again for every frame, which halves the frame rate for a lens a few pixels wide.
 */
export function lightGlass(root: THREE.Object3D) {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    const m = mesh.material as THREE.MeshPhysicalMaterial | undefined;
    if (!mesh.isMesh || !m?.transmission) return;
    const glass = m.clone();
    glass.transmission = 0;
    glass.thickness = 0;
    glass.roughness = 0.05;
    glass.envMapIntensity = 1.5;
    if (m.name === "Camera_01_lens") {
      // Coated front element: dark, with a strong reflection.
      glass.color.set("#0b0b14");
    } else {
      glass.color.set("#dfe6ea");
      glass.transparent = true;
      glass.opacity = 0.16;
      glass.depthWrite = false;
      mesh.castShadow = false;
    }
    mesh.material = glass;
  });
}
