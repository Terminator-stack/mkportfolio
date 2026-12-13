"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import * as THREE from "three";
import { Stage } from "./Stage";
import type { SceneState } from "./SceneMount";
import { Desk, WindowLight } from "./desk";
import { frameShot, minWidth } from "./framing";
import { pointer } from "./hooks";
import { useDrawing } from "./papers";

const { damp, clamp } = THREE.MathUtils;
const PITCH = 1.12;
const TRAVEL = 0.13;

export interface Tool {
  name: string;
  color: string;
  /** The icon as SVG markup. */
  svg: string;
}

/** Keycap with sloped sides, like a real mechanical keyboard. */
export function capGeometry(width = 1.04) {
  const g = new RoundedBoxGeometry(width, 0.46, 1.04, 5, 0.1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const s = 1 - 0.17 * (p.getY(i) / 0.46 + 0.5);
    // Same slope on both axes, however wide the key is.
    p.setX(i, p.getX(i) - (Math.sign(p.getX(i)) * Math.min(Math.abs(p.getX(i)), 0.52) * (1 - s)));
    p.setZ(i, p.getZ(i) * s);
  }
  g.computeVertexNormals();
  return g;
}

/** Breaks a long name into at most two lines that fit on the key. */
function lines(name: string) {
  if (name.length < 12) return [name];
  const words = name.split(" ");
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(" "), words.slice(half).join(" ")];
}

function legend({ name, color, svg }: Tool) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 320;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 12;
  const c = canvas.getContext("2d")!;
  c.textAlign = "center";
  c.fillStyle = "#e9e7e1";
  const rows = lines(name);
  const size = Math.min(34, 560 / Math.max(...rows.map((r) => r.length)));
  c.font = `600 ${size}px ${getComputedStyle(document.body).fontFamily}`;
  rows.forEach((row, i) => c.fillText(row, 160, (rows.length > 1 ? 252 : 268) + i * (size + 6)));
  const image = new Image();
  image.onload = () => {
    c.drawImage(image, 94, rows.length > 1 ? 58 : 70, 132, 132);
    texture.needsUpdate = true;
  };
  // Only the root size changes: shapes inside the icon keep their own width and height.
  const sized = svg.replace(/^<svg[^>]*>/, (tag) => tag.replace(/ (width|height|color|style|class)="[^"]*"/g, "").replace("<svg", `<svg width="264" height="264" color="${color}"`));
  image.src = `data:image/svg+xml;utf8,${encodeURIComponent(sized)}`;
  return texture;
}

/** Soft square falloff, so light seems to spill out from under a pressed key. */
function drawGlow(c: CanvasRenderingContext2D, w: number) {
  c.filter = `blur(${w * 0.085}px)`;
  c.fillStyle = "#fff";
  c.fillRect(w * 0.23, w * 0.23, w * 0.54, w * 0.54);
}

function Viewer({ cols, rows, still }: { cols: number; rows: number; still: boolean }) {
  const sway = useRef(new THREE.Vector2());
  const age = useRef(0);
  useFrame(({ camera, size, gl }, delta) => {
    const dt = Math.min(delta, 0.1);
    age.current += dt;
    // -1 when the section enters at the bottom of the window, 1 when it leaves at the top.
    const box = gl.domElement.getBoundingClientRect();
    const scroll = still ? 0 : clamp(1 - (2 * (box.top + box.height)) / (window.innerHeight + box.height), -1, 1);
    const s = sway.current;
    s.x = damp(s.x, still ? 0.1 : pointer.x * 0.12 + scroll * 0.28 + Math.sin(age.current * 0.3) * 0.02, still ? 1000 : 3, dt);
    s.y = damp(s.y, still ? 0 : scroll * 0.3 - pointer.y * 0.05, still ? 1000 : 3, dt);
    const wide = cols > 3;
    const tilt = (wide ? 1.25 : 2.6) + s.y;
    frameShot(camera, size, {
      at: [0, 0.2, wide ? 0.05 : 0.1],
      eye: [Math.sin(s.x), tilt, Math.cos(s.x)],
      span: cols * PITCH + (wide ? 1.7 : 0.55),
      tall: rows * PITCH * (wide ? 0.95 : 1) + (wide ? 1.4 : 0.6),
    });
  });
  return null;
}

function Keys({ tools, cols, rows, still, onActive }: { tools: Tool[]; cols: number; rows: number; still: boolean; onActive: (i: number | null) => void }) {
  const group = useRef<THREE.Group>(null);
  const age = useRef(0);
  const hover = useRef<number | null>(null);
  const tap = useRef({ key: -1, at: 0, next: 2.6, n: 0 });
  const soft = useDrawing(drawGlow, 256, 256);
  const cap = useMemo(() => capGeometry(), []);
  const maps = useMemo(() => tools.map(legend), [tools]);
  useEffect(() => () => cap.dispose(), [cap]);
  useEffect(() => () => maps.forEach((m) => m.dispose()), [maps]);

  useFrame((_, delta) => {
    age.current += Math.min(delta, 0.1);
    const t = age.current;
    const auto = tap.current;
    if (!still && hover.current === null && t > auto.next) {
      // Walks over the board in steps of 7, which visits every key before repeating.
      auto.key = (auto.n++ * 7) % tools.length;
      auto.at = t;
      auto.next = t + 1.1;
    }
    group.current?.children.forEach((key, i) => {
      const x = i % cols;
      const z = Math.floor(i / cols);
      const rise = still ? 1 : clamp((t - 0.15 - (x + z) * 0.09) / 0.65, 0, 1);
      const bounce = 1 + 2.2 * Math.pow(rise - 1, 3) + 1.2 * Math.pow(rise - 1, 2);
      const pressed = hover.current === i || (auto.key === i && t - auto.at < 0.2);
      const [body, glow] = key.children as [THREE.Group, THREE.Mesh];
      const down = still ? 0 : damp(body.userData.down ?? 0, pressed ? 1 : 0, pressed ? 28 : 14, Math.min(delta, 0.1));
      body.userData.down = down;
      body.position.y = 0.44 - down * TRAVEL - (1 - bounce) * 0.75;
      const lit = damp(glow.userData.lit ?? 0, pressed ? 1 : 0, pressed ? 20 : 3.5, Math.min(delta, 0.1));
      glow.userData.lit = lit;
      (glow.material as THREE.MeshBasicMaterial).opacity = lit;
    });
  });

  return (
    <group ref={group}>
      {tools.map((tool, i) => (
        <group key={tool.name} position={[((i % cols) - (cols - 1) / 2) * PITCH, 0, (Math.floor(i / cols) - (rows - 1) / 2) * PITCH]}>
          <group
            onPointerOver={(e) => {
              e.stopPropagation();
              hover.current = i;
              onActive(i);
            }}
            onPointerOut={() => {
              if (hover.current !== i) return;
              hover.current = null;
              onActive(null);
            }}
          >
            <mesh geometry={cap} castShadow receiveShadow>
              <meshStandardMaterial color="#232628" roughness={0.62} />
            </mesh>
            <mesh position-y={0.2315} rotation-x={-Math.PI / 2} raycast={() => null}>
              <planeGeometry args={[0.8, 0.8]} />
              <meshStandardMaterial map={maps[i]} emissive="#ffffff" emissiveMap={maps[i]} emissiveIntensity={0.28} transparent roughness={0.7} polygonOffset polygonOffsetFactor={-2} />
            </mesh>
          </group>
          <mesh rotation-x={-Math.PI / 2} position-y={0.222} raycast={() => null}>
            <planeGeometry args={[1.9, 1.9]} />
            <meshBasicMaterial map={soft} color={tool.color} transparent opacity={0} depthWrite={false} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function KeyboardScene({ active, still, onReady, tools, onActive }: SceneState & { tools: Tool[]; onActive: (i: number | null) => void }) {
  const [cols] = useState(() => (minWidth(768) ? 6 : 3));
  const rows = Math.ceil(tools.length / cols);
  const w = cols * PITCH + 0.26;
  const d = rows * PITCH + 0.26;
  return (
    <Stage active={active} still={still} onReady={onReady} camera={{ position: [0, 8, 8], fov: 28, near: 0.5, far: 60 }}>
      <Viewer cols={cols} rows={rows} still={still} />
      <WindowLight />
      <Desk fade={cols > 3 ? [3.4, 7] : [3.8, 7]} />
      {/* Aluminium case with a dark plate under the keys. */}
      <RoundedBox args={[w, 0.2, d]} radius={0.09} smoothness={5} position-y={0.1} castShadow receiveShadow>
        <meshStandardMaterial color="#8d8f90" metalness={0.9} roughness={0.38} />
      </RoundedBox>
      <mesh position-y={0.206} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[w - 0.2, d - 0.2]} />
        <meshStandardMaterial color="#0c0d0e" roughness={0.9} />
      </mesh>
      <Keys tools={tools} cols={cols} rows={rows} still={still} onActive={onActive} />
    </Stage>
  );
}
