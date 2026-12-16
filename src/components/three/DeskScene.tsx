"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Stage } from "./Stage";
import type { SceneState } from "./SceneMount";
import { Easel, Laptop, Phone, Tablet, crisp, lean } from "./devices";
import { Desk, WindowLight } from "./desk";
import { CoffeeCup, LeatherNotebook, Pen, Real, RealFrame, RealLamp } from "./real";
import { Motes, Settle, Steam, drawLost, easeOut, useChatScreen } from "./objects";
import { useDrawing } from "./papers";
import { frameShot, minWidth } from "./framing";
import { Scanned, preloadScans } from "./scanned";

preloadScans(["potted_plant_04", "alarm_clock_01", "round_spectacles"]);
import { pointer } from "./hooks";

type Shot = Omit<Parameters<typeof frameShot>[2], "eye"> & { eye: [number, number, number] };

/** Camera for the page heroes: it glides in, sways with the pointer and rises as the page scrolls. */
function Viewer({ shot, still, turn }: { shot: Shot; still: boolean; turn?: RefObject<number> }) {
  const sway = useRef(new THREE.Vector2());
  const age = useRef(0);
  useFrame(({ camera, size }, delta) => {
    const dt = Math.min(delta, 0.1);
    age.current += dt;
    const away = still ? 0 : 1 - easeOut(age.current, 2.8);
    const breath = still ? 0 : Math.sin(age.current * 0.35) * 0.012;
    const s = sway.current;
    const scroll = still || turn ? 0 : Math.min(1, window.scrollY / window.innerHeight);
    s.x = THREE.MathUtils.damp(s.x, (still ? 0 : pointer.x * 0.07) + scroll * 0.25 + (turn?.current ?? 0), still ? 1000 : 3.5, dt);
    s.y = THREE.MathUtils.damp(s.y, (still ? 0 : pointer.y * 0.04) + scroll * 0.3, still ? 1000 : 3.5, dt);
    const [x, y, z] = shot.eye;
    const a = Math.atan2(x, z) + s.x + breath + away * 0.42;
    const r = Math.hypot(x, z);
    frameShot(camera, size, { ...shot, side: shot.side && minWidth(1280), zoom: 1 - away * 0.2, eye: [Math.sin(a) * r, y + s.y * r + away * 0.35, Math.cos(a) * r] });
  });
  return null;
}

function ServicesSet({ still }: { still: boolean }) {
  const [a, b, c] = useTexture(["/projects/swordyslauncher/cover-2.webp", "/projects/stockroom/cover.webp", "/projects/droplink/mobile-2.webp"], crisp);
  return (
    <>
      <Laptop screen={a} still={still} rotation-y={0.16} position={[-0.6, 0, -0.5]} />
      <Easel position={[2.15, 0, 0.1]} rotation-y={-0.3} width={1.2} tilt={1.1}>
        <Tablet screen={b} position={[0, 0, -0.98]} />
      </Easel>
      <Settle still={still} delay={0.4}>
        <Phone screen={c} position={[0.75, 0, 1.75]} rotation-y={-0.2} />
      </Settle>
      <Settle still={still} delay={0.7}>
        <Pen kind="pen_fancy" position={[-1.5, 0, 1.6]} rotation-y={0.35} />
      </Settle>
      <Settle still={still} delay={0.85}>
        <Scanned name="round_spectacles" position={[-0.4, 0, 2.05]} rotation-y={-0.3} />
      </Settle>
      <Scanned name="potted_plant_04" position={[2.7, 0, -2.1]} rotation-y={1} />
      <Motes still={still} />
    </>
  );
}

function PortfolioSet({ covers, index, still }: { covers: string[]; index: number; still: boolean }) {
  const maps = useTexture(covers.map(lean), crisp);
  return (
    <>
      <Laptop screen={maps[index]} still={still} rotation-y={0.12} position={[0, 0, -0.1]} />
      <Settle still={still} delay={0.35}>
        <LeatherNotebook position={[2.85, 0, 0.6]} rotation-y={-0.2} />
      </Settle>
      <Scanned name="potted_plant_04" position={[2.75, 0, -1.6]} rotation-y={1} />
      <Motes still={still} />
    </>
  );
}

/** Tells three.js the canvas behind a texture has been redrawn. */
function refresh(t: THREE.Texture) {
  t.needsUpdate = true;
}

/** A framed "MK" plaque, drawn on a canvas in the site's serif. */
function usePlaque() {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1000;
    c.height = 1240;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
  useEffect(() => {
    const c = texture.image as HTMLCanvasElement;
    const ctx = c.getContext("2d")!;
    const css = getComputedStyle(document.documentElement);
    const serif = css.getPropertyValue("--font-serif").trim() || "Georgia, serif";
    const accent = css.getPropertyValue("--accent-light").trim() || "#9CE61A";
    let live = true;
    function draw() {
      if (!live) return;
      const { width: w, height: h } = c;
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.25, 40, w * 0.5, h * 0.45, h * 0.8);
      bg.addColorStop(0, "#1e1e1c");
      bg.addColorStop(1, "#0a0a09");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 3;
      ctx.strokeRect(60, 60, w - 120, h - 120);
      ctx.textAlign = "center";
      ctx.fillStyle = accent;
      ctx.font = `italic 400 420px ${serif}`;
      ctx.fillText("MK", w / 2, h * 0.56);
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.font = `500 38px ui-sans-serif, system-ui, sans-serif`;
      ctx.letterSpacing = "12px";
      ctx.fillText("KARACHI · EST. 2024", w / 2, h * 0.78);
      refresh(texture);
    }
    draw();
    document.fonts.ready.then(draw);
    return () => {
      live = false;
    };
  }, [texture]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function AboutSet({ still }: { still: boolean }) {
  const plaque = usePlaque();
  return (
    <>
      <RealFrame map={plaque} position={[-0.1, 0, -0.2]} rotation-y={0.16} />
      <Real name="camera" size={1.15} position={[2.45, 0, -0.2]} rotation-y={-0.35} />
      <Settle still={still} delay={0.35}>
        <LeatherNotebook position={[2.5, 0, 1.95]} rotation-y={-0.3} />
      </Settle>
      <Settle still={still} delay={0.6}>
        <Scanned name="round_spectacles" position={[0.65, 0, 1.75]} rotation-y={0.5} />
      </Settle>
      <Settle still={still} delay={0.5}>
        <CoffeeCup position={[-1.05, 0, 1.6]} rotation-y={2.6} />
      </Settle>
      <Steam still={still} position={[-1.05, -0.25, 1.6]} />
      <Scanned name="potted_plant_04" position={[3.9, 0, -1.3]} rotation-y={2} />
      <Motes still={still} />
    </>
  );
}

function ContactSet({ still }: { still: boolean }) {
  const chat = useChatScreen(still);
  return (
    <>
      <Laptop screen={chat} still={still} rotation-y={0.16} position={[-0.3, 0, -0.1]} />
      <Settle still={still} delay={0.35}>
        <Scanned name="alarm_clock_01" size={0.75} position={[2.35, 0, -0.75]} rotation-y={-0.35} />
      </Settle>
      <Settle still={still} delay={0.6}>
        <LeatherNotebook position={[2.75, 0, 1.4]} rotation-y={-0.22} />
        <Pen kind="pen_fancy" position={[2.75, 0.255, 1.4]} rotation-y={0.75} />
      </Settle>
      <RealLamp still={still} position={[3.5, 0, -1.5]} rotation-y={-0.2} scale={0.8} />
      <Motes still={still} />
    </>
  );
}

function PrivacySet({ still }: { still: boolean }) {
  return (
    <>
      <Settle still={still}>
        <Real name="padlock" size={0.052} position={[0, 0, 0]} rotation-y={0.3} />
      </Settle>
      <Settle still={still} delay={0.45}>
        <LeatherNotebook position={[2.05, 0, 0.75]} rotation-y={-0.35} />
      </Settle>
      <Settle still={still} delay={0.7}>
        <Pen kind="pen_fancy" position={[-0.2, 0, 1.35]} rotation-y={0.25} />
      </Settle>
      <Scanned name="potted_plant_04" position={[2.35, 0, -2.4]} />
      <Motes still={still} />
    </>
  );
}

function LostSet({ still }: { still: boolean }) {
  const screen = useDrawing(drawLost, 1280, 800);
  return (
    <>
      <Laptop screen={screen} still={still} rotation-y={0.18} position={[-0.2, 0, 0]} />
      <RealLamp still={still} position={[2.6, 0, -1.4]} rotation-y={-0.3} scale={0.8} />
      <Settle still={still} delay={0.5}>
        <CoffeeCup position={[2.55, 0, 0.6]} rotation-y={-0.5} />
      </Settle>
      <Steam still={still} position={[2.55, -0.25, 0.6]} />
      <Motes still={still} />
    </>
  );
}

function CasePhone({ src }: { src: string }) {
  const map = useTexture(lean(src), crisp);
  return (
    <Easel position={[2.35, 0, 0.75]} rotation-y={-0.25}>
      <Phone screen={map} position={[0, 0, -0.83]} />
    </Easel>
  );
}

function CaseSet({ screen, tall, mobile, still }: { screen: string; tall: boolean; mobile?: string; still: boolean }) {
  const map = useTexture(lean(screen), crisp);
  const image = map.image as HTMLImageElement;
  return (
    <>
      <Laptop screen={map} screenAspect={image.width / image.height} scroll={tall} still={still} position={[mobile ? -0.3 : 0, 0, 0]} />
      {mobile && <CasePhone src={mobile} />}
    </>
  );
}

export type DeskProps =
  | { set: "services" }
  | { set: "about" }
  | { set: "contact" }
  | { set: "privacy" }
  | { set: "lost" }
  | { set: "portfolio"; covers: string[]; index: number }
  | { set: "case"; screen: string; tall: boolean; mobile?: string; turn: RefObject<number> };

const SHOTS: Record<DeskProps["set"], Shot> = {
  services: { at: [0.75, 0.65, 0.2], eye: [0.12, 0.62, 1], span: 6.5, tall: 4.4, side: true },
  about: { at: [0.9, 1.45, 0], eye: [0.05, 0.32, 1], span: 6.1, tall: 4.6, side: true },
  contact: { at: [0.85, 0.95, 0.1], eye: [0.05, 0.42, 1], span: 6.1, tall: 4.2, side: true },
  privacy: { at: [0.75, 1.05, 0.1], eye: [0.05, 0.42, 1], span: 4.7, tall: 3.6, side: true },
  lost: { at: [0.6, 1, 0], eye: [0.08, 0.4, 1], span: 5.9, tall: 4, side: true },
  portfolio: { at: [0.75, 0.85, 0], eye: [-0.1, 0.4, 1], span: 5.9, tall: 3.8, side: true },
  case: { at: [0.35, 0.95, 0], eye: [0, 0.36, 1], span: 5.9, tall: 3.7 },
};

/** One walnut desk by a window, set differently for each page. */
export default function DeskScene({ active, still, onReady, ...props }: SceneState & DeskProps) {
  return (
    <Stage active={active} still={still} onReady={onReady} camera={{ position: [0, 4, 10], fov: 28, near: 0.5, far: 60 }}>
      <Viewer shot={SHOTS[props.set]} still={still} turn={props.set === "case" ? props.turn : undefined} />
      <WindowLight />
      <Desk fade={[3.6, 7.5]} />
      {props.set === "services" && <ServicesSet still={still} />}
      {props.set === "about" && <AboutSet still={still} />}
      {props.set === "contact" && <ContactSet still={still} />}
      {props.set === "privacy" && <PrivacySet still={still} />}
      {props.set === "lost" && <LostSet still={still} />}
      {props.set === "portfolio" && <PortfolioSet covers={props.covers} index={props.index} still={still} />}
      {props.set === "case" && <CaseSet screen={props.screen} tall={props.tall} mobile={props.mobile} still={still} />}
    </Stage>
  );
}
