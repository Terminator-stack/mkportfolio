"use client";

import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Stage } from "./Stage";
import type { SceneState } from "./SceneMount";
import { Easel, Laptop, Phone, Tablet, crisp } from "./devices";
import { Desk, Mug, Paper, Pencil, WindowLight } from "./desk";
import { browserTexture, drawBrief, drawChecklist, drawCode, drawPlan, drawSchema, drawSwatches, drawWireDesktop, drawWirePhone, useDrawing } from "./papers";
import { frameShot, minWidth } from "./framing";
import { pointer } from "./hooks";

const COUNT = 8;
const GAP = 11;

function Brief() {
  const brief = useDrawing(drawBrief, 1024, 1448);
  return (
    <>
      <Paper rotation-y={-0.2} position={[0.25, 0, 0.05]} lift={0} />
      <Paper map={brief} rotation-y={0.05} position={[0, 0.006, 0]} />
      <Pencil position={[1.75, 0, 0.5]} rotation-y={1.25} />
      <Mug position={[-1.95, 0, -0.9]} rotation-y={2.6} />
    </>
  );
}

function Plan() {
  const plan = useDrawing(drawPlan, 1024, 1448);
  const brief = useDrawing(drawBrief, 1024, 1448);
  return (
    <>
      <Paper map={brief} rotation-y={0.2} position={[-0.7, 0, -0.25]} lift={0} />
      <Paper map={plan} rotation-y={-0.05} position={[0.65, 0.008, 0.05]} />
      <Pencil position={[2.15, 0, 0.1]} rotation-y={-1.2} color="#8c3b2a" />
    </>
  );
}

function Wireframes() {
  const desktop = useDrawing(drawWireDesktop, 1500, 1060);
  const phone = useDrawing(drawWirePhone, 800, 1131);
  return (
    <>
      <Paper map={phone} w={2.1} h={2.97} rotation-y={-0.16} position={[1.5, 0, -0.15]} lift={0.04} />
      <Paper map={desktop} w={3.26} h={2.3} rotation-y={0.09} position={[-0.5, 0.008, 0.2]} />
      <Pencil position={[-0.15, 0.02, 0.75]} rotation-y={0.75} color="#c79a2b" />
    </>
  );
}

function Design() {
  const screen = useTexture("/projects/stockroom/cover.jpg", crisp);
  const swatches = useDrawing(drawSwatches, 400, 960);
  return (
    <>
      <Tablet screen={screen} position={[-0.45, 0, 0]} rotation-y={0.07} scale={1.18} />
      <Paper map={swatches} w={0.95} h={2.28} position={[1.85, 0, 0.1]} rotation-y={-0.14} lift={0.02} />
      <Pencil position={[0.2, 0, 1.65]} rotation-y={0.1} color="#e8e6e0" />
    </>
  );
}

function Frontend({ still }: { still: boolean }) {
  const code = useDrawing(drawCode, 1600, 1000);
  return (
    <>
      <Laptop screen={code} still={still} rotation-y={0.1} />
      <Mug position={[2.35, 0, -0.5]} rotation-y={-0.4} />
    </>
  );
}

function Backend() {
  const schema = useDrawing(drawSchema, 1600, 1000);
  const plan = useDrawing(drawPlan, 1024, 1448);
  return (
    <>
      <Paper map={plan} position={[1.3, 0, -0.4]} rotation-y={-0.3} lift={0} />
      <Easel width={1.5} tilt={0.5} position={[-0.3, 0, 0.55]} rotation-y={0.06}>
        <Tablet screen={schema} scale={1.2} position={[0, 0.02, -1.15]} />
      </Easel>
    </>
  );
}

function Testing({ still }: { still: boolean }) {
  const [screen, small] = useTexture(["/projects/stockroom/cover.jpg", "/projects/stockroom/mobile.jpg"], crisp);
  const list = useDrawing(drawChecklist, 1024, 1448);
  return (
    <>
      <Laptop screen={screen} still={still} scale={0.92} position={[-0.75, 0, -0.75]} rotation-y={0.16} />
      <Paper map={list} w={1.95} h={2.76} position={[1.75, 0, 0.35]} rotation-y={-0.12} />
      <Phone screen={small} position={[0.1, 0, 1.25]} rotation-y={0.14} />
    </>
  );
}

function Launch({ still }: { still: boolean }) {
  const [screen, small] = useTexture(["/projects/stockroom/cover.jpg", "/projects/stockroom/mobile.jpg"], crisp);
  const live = useMemo(() => browserTexture(screen.image as HTMLImageElement, "stockroom-demo-hazel.vercel.app"), [screen]);
  useEffect(() => () => live.dispose(), [live]);
  return (
    <>
      <Laptop screen={live} still={still} position={[-0.25, 0, 0]} />
      <Easel position={[1.95, 0, 0.7]} rotation-y={-0.22}>
        <Phone screen={small} position={[0, 0, -0.83]} />
      </Easel>
    </>
  );
}

/** Where the camera stands at each stop: steep over paper, low in front of screens. */
const VIEWS: { look: number; pitch: number; span: number; tall: number; yaw: number }[] = [
  { look: 0.05, pitch: 1.75, span: 4.7, tall: 3.6, yaw: 0.16 },
  { look: 0.05, pitch: 1.75, span: 4.9, tall: 3.6, yaw: -0.12 },
  { look: 0.05, pitch: 1.6, span: 5.2, tall: 3.5, yaw: 0.14 },
  { look: 0.05, pitch: 1.35, span: 5, tall: 3.5, yaw: -0.14 },
  { look: 0.95, pitch: 0.5, span: 4.9, tall: 4, yaw: 0.16 },
  { look: 0.45, pitch: 0.95, span: 4.9, tall: 3.5, yaw: -0.12 },
  { look: 0.75, pitch: 0.78, span: 5.4, tall: 5, yaw: 0.1 },
  { look: 0.8, pitch: 0.42, span: 5.7, tall: 3.5, yaw: -0.06 },
];

/** A charging cable that runs from the first sheet to the finished product and fills up on the way. */
function Cable({ travel }: { travel: RefObject<number> }) {
  const lit = useRef<THREE.Mesh>(null);
  const [base, glow] = useMemo(() => {
    const pts = Array.from({ length: COUNT * 3 + 2 }, (_, i) => {
      const x = -GAP * 0.7 + i * (GAP / 3);
      return new THREE.Vector3(x, 0.035, -2.05 + Math.sin(i * 1.7) * 0.32);
    }).filter((p) => p.x < (COUNT - 1) * GAP - 0.6);
    pts.push(new THREE.Vector3((COUNT - 1) * GAP - 0.25, 0.05, -1.15));
    const curve = new THREE.CatmullRomCurve3(pts);
    return [new THREE.TubeGeometry(curve, 700, 0.032, 10), new THREE.TubeGeometry(curve, 700, 0.034, 10)];
  }, []);
  useEffect(() => () => [base, glow].forEach((g) => g.dispose()), [base, glow]);
  useFrame(() => {
    const g = lit.current?.geometry;
    if (!g?.index) return;
    const p = (travel.current + 0.7) / (COUNT - 1 + 0.7);
    g.setDrawRange(0, Math.floor((g.index.count / 60) * Math.min(1, p)) * 60);
  });
  return (
    <>
      <mesh geometry={base} castShadow receiveShadow>
        <meshStandardMaterial color="#d9d6cf" roughness={0.6} />
      </mesh>
      <mesh ref={lit} geometry={glow} frustumCulled={false}>
        <meshStandardMaterial color="#86b83c" roughness={0.5} />
      </mesh>
    </>
  );
}

function Station({ i, travel, children }: { i: number; travel: RefObject<number>; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.visible = Math.abs(travel.current - i) < 1.35;
  });
  return (
    <group ref={ref} position-x={i * GAP}>
      {children}
    </group>
  );
}

export interface RoadmapState {
  /** Fractional stop the scroll position points at, 0..7. */
  stop: () => number;
  /** 0..1 over the last stretch of scroll. */
  launch: () => number;
}

const mix = THREE.MathUtils.lerp;

function World({ stop, launch, still }: RoadmapState & { still: boolean }) {
  const travel = useRef(0);
  const push = useRef(0);
  const focus = useRef(new THREE.Vector3());

  useFrame(({ camera, size }, delta) => {
    const dt = Math.min(delta, 0.1);
    travel.current = THREE.MathUtils.damp(travel.current, stop(), 5, dt);
    push.current = THREE.MathUtils.damp(push.current, launch(), 5, dt);
    const s = THREE.MathUtils.clamp(travel.current, 0, COUNT - 1);
    const a = VIEWS[Math.floor(s)];
    const b = VIEWS[Math.min(COUNT - 1, Math.floor(s) + 1)];
    const t = s % 1;
    const between = Math.sin(t * Math.PI) ** 2;
    const wide = minWidth(1024);
    focus.current.set(s * GAP, 0, 0);
    frameShot(camera, size, {
      at: [s * GAP, mix(a.look, b.look, t) + push.current * 0.2, 0],
      eye: [mix(a.yaw, b.yaw, t) + (still ? 0 : pointer.x * 0.06), mix(a.pitch, b.pitch, t) - push.current * 0.12, 1],
      span: mix(a.span, b.span, t) + between * 2.2,
      tall: mix(a.tall, b.tall, t) + between * 1.4,
      side: wide,
      top: wide ? 70 : 84,
      bottom: wide ? 0 : minWidth(640) ? 470 : 365,
      zoom: 1 + push.current * 0.12,
    });
  });

  const sets = [
    <Brief key="0" />,
    <Plan key="1" />,
    <Wireframes key="2" />,
    <Design key="3" />,
    <Frontend key="4" still={still} />,
    <Backend key="5" />,
    <Testing key="6" still={still} />,
    <Launch key="7" still={still} />,
  ];

  return (
    <>
      <WindowLight focus={focus} panes={26} />
      <Desk focus={focus} fade={[4.5, 8.5]} />
      <Cable travel={travel} />
      {sets.map((set, i) => (
        <Station key={i} i={i} travel={travel}>
          {set}
        </Station>
      ))}
    </>
  );
}

export default function RoadmapScene({ stop, launch, ...state }: SceneState & RoadmapState) {
  return (
    <Stage {...state} camera={{ position: [0, 8, 7], fov: 28, near: 0.5, far: 70 }}>
      <World stop={stop} launch={launch} still={state.still} />
    </Stage>
  );
}
