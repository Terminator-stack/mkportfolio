"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTexture } from "./textures";
import { Stage } from "./Stage";
import type { SceneState } from "./SceneMount";
import { Easel, Laptop, Phone, Tablet, crisp } from "./devices";
import { Paper } from "./desk";
import { DeskMat, WalnutDesk, WindowSun } from "./studioDesk";
import { CoffeeCup, LeatherNotebook, Pen, Real } from "./real";
import { Scanned } from "./scanned";
import { browserTexture, drawBrief, drawChecklist, drawCode, drawPlan, drawSchema, drawSwatches, drawWireDesktop, drawWirePhone, useDrawing } from "./papers";
import { frameShot, minWidth } from "./framing";
import { calm, pointer } from "./hooks";

const COUNT = 8;
const GAP = 8.4;

/** Lies flat, as if just put down. */
const Magnifier = ({ x, z, turn }: { x: number; z: number; turn: number }) => (
  <group position={[x, 0.13, z]} rotation-y={turn}>
    <group rotation-x={-Math.PI / 2} position-z={1.3}>
      <Real name="magnifier" size={0.85} />
    </group>
  </group>
);

interface Arriving {
  still: boolean;
  travel: RefObject<number>;
  i: number;
}

function Brief() {
  const brief = useDrawing(drawBrief, 1024, 1448);
  return (
    <>
      <group rotation-y={0.1} position={[-0.1, 0, 0.12]}>
        <Real name="clipboard" />
        <Paper map={brief} w={1.92} h={2.72} lift={0.03} position={[0, 0.055, 0.28]} />
      </group>
      <Pen kind="pen_fancy" position={[1.45, 0, 0.1]} rotation-y={1.35} />
      <CoffeeCup position={[2.1, 0, -0.85]} rotation-y={2.6} />
      <Scanned name="round_spectacles" position={[2.15, 0, 1.15]} rotation-y={0.5} />
    </>
  );
}

function Plan() {
  const plan = useDrawing(drawPlan, 1024, 1448);
  const brief = useDrawing(drawBrief, 1024, 1448);
  return (
    <>
      <Paper map={brief} rotation-y={0.24} position={[-0.85, 0, -0.1]} lift={0.02} />
      <Paper map={plan} rotation-y={-0.06} position={[0.15, 0.01, 0.1]} lift={0.07} />
      <Real name="compass" size={1.15} position={[2.05, 0, -0.45]} rotation-y={-0.5} />
      <Pen kind="pen_fancy" position={[1.75, 0, 1.05]} rotation-y={-1.1} />
      <Magnifier x={-2.35} z={-0.55} turn={-0.35} />
    </>
  );
}

function Wireframes() {
  const desktop = useDrawing(drawWireDesktop, 1500, 1060);
  const phone = useDrawing(drawWirePhone, 800, 1131);
  return (
    <>
      <Paper map={phone} w={2.1} h={2.97} rotation-y={-0.17} position={[1.35, 0, 0]} lift={0.05} />
      <Paper map={desktop} w={3.26} h={2.3} rotation-y={0.09} position={[-0.7, 0.01, 0.35]} lift={0.06} />
      <Pen kind="pencil_new_a" position={[-0.2, 0.035, 0.95]} rotation-y={0.75} />
      <Pen kind="pencil_used" position={[2.6, 0, 0.9]} rotation-y={1.35} />
      <Pen kind="eraser" position={[-1.95, 0.03, -0.55]} rotation-y={0.6} />
      <Pen kind="pencilcup" position={[-1.35, 0, -1.25]} />
    </>
  );
}

function Design() {
  const screen = useTexture("/projects/stockroom/cover.webp", crisp);
  const swatches = useDrawing(drawSwatches, 400, 960);
  return (
    <>
      <Tablet screen={screen} position={[-0.45, 0, 0.1]} rotation-y={0.07} scale={1.2} />
      <Paper map={swatches} w={0.95} h={2.28} position={[1.7, 0, 0.15]} rotation-y={-0.14} lift={0.04} />
      <Pen kind="pen_fancy" position={[0.1, 0, 1.6]} rotation-y={0.1} />
      <Real name="camera" position={[2.25, 0, -1.65]} rotation-y={-0.45} />
    </>
  );
}

function Frontend({ still, travel, i }: Arriving) {
  const code = useDrawing(drawCode, 1600, 1000);
  return (
    <>
      <Laptop screen={code} still={still} lid={() => lidAt(travel.current, i)} rotation-y={0.1} />
      <CoffeeCup position={[2.45, 0, -0.5]} rotation-y={-0.4} />
      <Real name="watch" position={[2.35, 0, 1]} rotation-y={1.2} />
    </>
  );
}

function Backend() {
  const schema = useDrawing(drawSchema, 1600, 1000);
  const plan = useDrawing(drawPlan, 1024, 1448);
  return (
    <>
      <Paper map={plan} position={[1.35, 0, 0]} rotation-y={-0.3} lift={0.03} />
      <Easel width={1.5} tilt={0.62} position={[-0.45, 0, 0.6]} rotation-y={0.06}>
        <Tablet screen={schema} scale={1.2} position={[0, 0.02, -1.15]} />
      </Easel>
      <Real name="padlock" size={0.02} position={[2.3, 0, -0.95]} rotation-y={-0.5} />
      <Pen kind="pen_fancy" position={[1.75, 0.015, 0.85]} rotation-y={0.9} />
    </>
  );
}

function Testing({ still, travel, i }: Arriving) {
  const [screen, small] = useTexture(["/projects/stockroom/cover.webp", "/projects/stockroom/mobile-2.webp"], crisp);
  const list = useDrawing(drawChecklist, 1024, 1448);
  return (
    <>
      <Laptop screen={screen} still={still} lid={() => lidAt(travel.current, i)} scale={0.92} position={[-0.75, 0, -0.7]} rotation-y={0.16} />
      <Paper map={list} w={1.95} h={2.76} position={[1.75, 0, 0.3]} rotation-y={-0.12} lift={0.06} />
      <Phone screen={small} position={[0.1, 0, 1.2]} rotation-y={0.14} />
      <Pen kind="pen_fancy" position={[2.35, 0.02, 0.9]} rotation-y={1.1} />
    </>
  );
}

function Launch({ still, travel, i }: Arriving) {
  const [screen, small] = useTexture(["/projects/stockroom/cover.webp", "/projects/stockroom/mobile-2.webp"], crisp);
  const live = useMemo(() => browserTexture(screen.image as CanvasImageSource, "stockroom-demo-hazel.vercel.app"), [screen]);
  useEffect(() => () => live.dispose(), [live]);
  return (
    <>
      <Laptop screen={live} still={still} lid={() => lidAt(travel.current, i)} position={[-0.25, 0, 0]} />
      <Easel position={[1.95, 0, 0.7]} rotation-y={-0.22}>
        <Phone screen={small} position={[0, 0, -0.83]} />
      </Easel>
      <CoffeeCup position={[-2.5, 0, 0.5]} rotation-y={0.7} />
    </>
  );
}

/** What already stands at the back of the desk, out of focus behind the work. `x` runs along the whole desk. */
function Backdrop({ travel }: { travel: RefObject<number> }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    for (const o of ref.current?.children ?? []) o.visible = Math.abs(o.position.x - travel.current * GAP) < 7;
  });
  return (
    <group ref={ref}>
      <Books x={-1.6} turn={0.15} />
      <Scanned name="potted_plant_04" position={[GAP * 0.5 - 0.4, 0, -2.6]} rotation-y={0.6} />
      <Scanned name="alarm_clock_01" size={0.8} position={[GAP + 1.5, 0, -2.6]} rotation-y={-0.25} />
      <Books x={GAP * 1.5} turn={-0.25} />
      <Scanned name="potted_plant_04" position={[GAP * 2 + 1.5, 0, -2.8]} rotation-y={2.4} />
      <CoffeeCup position={[GAP * 2.5, 0, -1.7]} rotation-y={1} />
      <Books x={GAP * 3 - 1.4} turn={0.2} />
      <Scanned name="potted_plant_04" position={[GAP * 3.5 + 0.2, 0, -2.5]} rotation-y={1.5} />
      <Books x={GAP * 4.5} turn={-0.2} />
      <Scanned name="alarm_clock_01" size={0.8} position={[GAP * 5 - 1.7, 0, -2.7]} rotation-y={0.3} />
      <Scanned name="potted_plant_04" position={[GAP * 5 + 1.3, 0, -2.9]} rotation-y={3.4} />
      <Books x={GAP * 5.6} turn={0.3} />
      <Real name="camera" position={[GAP * 6 + 2.3, 0, -2.5]} rotation-y={-0.5} />
      <Scanned name="potted_plant_04" position={[GAP * 7 + 2.6, 0, -2.2]} rotation-y={0.2} />
      <Books x={GAP * 7 - 2.7} turn={0.25} />
    </group>
  );
}
const Books = ({ x, turn }: { x: number; turn: number }) => (
  <group position={[x, 0, -2.8]} rotation-y={turn}>
    <LeatherNotebook />
    <LeatherNotebook position={[0.08, 0.25, 0.04]} rotation-y={0.28} />
  </group>
);

/** Where the camera stands at each stop: seated height, a little higher over paper. */
const VIEWS: { look: number; pitch: number; span: number; tall: number; yaw: number }[] = [
  { look: 0.1, pitch: 1.02, span: 5.2, tall: 3.5, yaw: 0.2 },
  { look: 0.1, pitch: 0.98, span: 5.3, tall: 3.5, yaw: -0.18 },
  { look: 0.1, pitch: 0.92, span: 5.5, tall: 3.4, yaw: 0.2 },
  { look: 0.15, pitch: 0.82, span: 5.3, tall: 3.4, yaw: -0.2 },
  { look: 0.85, pitch: 0.44, span: 5.4, tall: 4, yaw: 0.2 },
  { look: 0.5, pitch: 0.66, span: 5.3, tall: 3.5, yaw: -0.16 },
  { look: 0.7, pitch: 0.6, span: 5.7, tall: 4.4, yaw: 0.14 },
  { look: 0.8, pitch: 0.38, span: 5.9, tall: 3.6, yaw: -0.1 },
];

interface Rest {
  p: THREE.Vector3;
  r: THREE.Euler;
}

/** 0 when the camera is a stop away, 1 once it is nearly here. */
const arrival = (travel: number, i: number) => (i === 0 ? 1 : THREE.MathUtils.clamp((travel - (i - 1) - 0.1) / 0.85, 0, 1));

/** Laptops open as the camera reaches them. */
const lidAt = (travel: number, i: number) => THREE.MathUtils.smootherstep(arrival(travel, i), 0.45, 1);

/** The work of one step, laid out on its leather mat one thing after another as the camera arrives, the way a hand would. */
function Station({ i, travel, still, children }: { i: number; travel: RefObject<number>; still: boolean; children: ReactNode }) {
  const all = useRef<THREE.Group>(null);
  const work = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!all.current || !work.current) return;
    all.current.visible = Math.abs(travel.current - i) < 1.15;
    if (!all.current.visible || still) return;
    const arrive = arrival(travel.current, i);
    work.current.children.forEach((o, j) => {
      const rest = (o.userData.rest ??= { p: o.position.clone(), r: o.rotation.clone() }) as Rest;
      const start = j * 0.09;
      const a = THREE.MathUtils.clamp((arrive - start) / 0.55, 0, 1);
      const away = (1 - a) ** 3;
      const side = j % 2 ? 1 : -1;
      // Carried in just above the desk, then set down.
      o.position.set(rest.p.x + away * 2.6, rest.p.y + Math.min(1, away * 5) * 0.14, rest.p.z + away * 0.9 * side);
      o.rotation.set(rest.r.x, rest.r.y + away * 0.45 * side, rest.r.z);
    });
  });
  return (
    <group ref={all} position-x={i * GAP}>
      <DeskMat />
      <group ref={work} position-y={DeskMat.height}>
        {children}
      </group>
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

function World({ stop, launch, still, lens, built, onBuilt }: RoadmapState & { still: boolean; lens: RefObject<THREE.Vector3>; /** How many stations stand on the desk so far. */ built: number; onBuilt: () => void }) {
  const travel = useRef(0);
  const push = useRef(0);
  const day = useRef(0);
  const roll = useRef(0);
  const focus = useRef(new THREE.Vector3());

  const settled = useRef(0);

  useFrame(({ camera, size, clock }, delta) => {
    const dt = Math.min(delta, 0.1);
    const before = travel.current;
    // A heavier, softer follow: the camera eases out of each stop and glides into the next.
    travel.current = THREE.MathUtils.damp(travel.current, stop(), 3.2, dt);
    const speed = dt > 0 ? (travel.current - before) / dt : 0;
    // Counts frames since the last real movement.
    settled.current = Math.abs(speed) > 0.002 ? 0 : settled.current + 1;
    day.current = travel.current / (COUNT - 1);
    push.current = THREE.MathUtils.damp(push.current, launch(), 5, dt);
    const s = THREE.MathUtils.clamp(travel.current, 0, COUNT - 1);
    const a = VIEWS[Math.floor(s)];
    const b = VIEWS[Math.min(COUNT - 1, Math.floor(s) + 1)];
    const t = s % 1;
    const between = Math.sin(t * Math.PI) ** 2;
    const wide = minWidth(1024);
    focus.current.set(s * GAP, 0, 0);
    lens.current.set(s * GAP, 0.3, -0.1);
    frameShot(camera, size, {
      at: [s * GAP, mix(a.look, b.look, t) + push.current * 0.2, 0],
      eye: [mix(a.yaw, b.yaw, t) + (still ? 0 : pointer.x * 0.06), mix(a.pitch, b.pitch, t) - push.current * 0.12, 1],
      span: mix(a.span, b.span, t) + between * 1.1,
      tall: mix(a.tall, b.tall, t) + between * 0.8,
      side: wide,
      top: wide ? 70 : 84,
      bottom: wide ? 0 : minWidth(640) ? 470 : 365,
      zoom: 1 + push.current * 0.12,
    });
    if (!still) {
      // Bank into the move like a camera on a crane, and breathe a little when resting.
      roll.current = THREE.MathUtils.damp(roll.current, THREE.MathUtils.clamp(-speed * 0.018, -0.022, 0.022), 4, dt);
      const t = clock.elapsedTime;
      camera.rotateZ(roll.current + Math.sin(t * 0.7) * 0.0025);
      camera.position.y += Math.sin(t * 0.9) * 0.012;
    }
  });

  const sets = [
    <Brief key="0" />,
    <Plan key="1" />,
    <Wireframes key="2" />,
    <Design key="3" />,
    <Frontend key="4" still={still} travel={travel} i={4} />,
    <Backend key="5" />,
    <Testing key="6" still={still} travel={travel} i={6} />,
    <Launch key="7" still={still} travel={travel} i={7} />,
  ];

  return (
    <>
      <WindowSun focus={focus} day={day} moving={() => settled.current < 120} />
      <WalnutDesk focus={focus} />
      <Backdrop travel={travel} />
      {sets.slice(0, built + 1).map((set, i) => (
        <Suspense key={i} fallback={null}>
          <Station i={i} travel={travel} still={still}>
            {set}
          </Station>
          <Built onBuilt={onBuilt} />
        </Suspense>
      ))}
    </>
  );
}

/** Says when the station next to it is complete, once the page has a free moment for the next one. */
function Built({ onBuilt }: { onBuilt: () => void }) {
  useEffect(() => {
    let gone = false;
    calm().then(() => !gone && onBuilt());
    return () => {
      gone = true;
    };
    // Once per station.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export default function RoadmapScene({ stop, launch, ...state }: SceneState & RoadmapState) {
  const lens = useRef(new THREE.Vector3());
  const [built, setBuilt] = useState(0);
  return (
    <Stage {...state} complete={built >= COUNT} lens={lens} shadowsEvery={0} camera={{ position: [0, 8, 7], fov: 28, near: 0.5, far: 70 }}>
      <World stop={stop} launch={launch} still={state.still} lens={lens} built={built} onBuilt={() => setBuilt((n) => n + 1)} />
    </Stage>
  );
}
