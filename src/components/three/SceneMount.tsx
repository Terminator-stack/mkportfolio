"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { afterFirst, calm, isPocket, usePocket, useReducedMotionPref, useWebGL } from "./hooks";

export interface SceneState {
  /** False while off screen, so the scene stops rendering. */
  active: boolean;
  /** The visitor asked for reduced motion: draw a still scene. */
  still: boolean;
  onReady: () => void;
}

/** Shared by every lit scene, fetched once the page is idle so the first one does not wait on the network. */
let warmed = false;
function warmUp() {
  if (warmed) return;
  warmed = true;
  calm().then(() => {
    fetch("/hdri/studio_512.hdr", { priority: "low" } as RequestInit).catch(() => {});
    // The three.js bundle itself: start parsing it before any scene asks for it.
    import("./Stage").catch(() => {});
  });
}

/** How far below the window, in px, a scene starts to load. */
const NEAR = 2400;

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Loads a 3D scene only when it is about to scroll into view and the page is at rest, and pauses it off screen.
 * Until it is ready, or if WebGL is unavailable, `photo` shows: the same picture, so the scene simply comes alive.
 * Phones and tablets keep the photo. Without one, `fallback` takes its place.
 */
export function SceneMount({
  children,
  fallback,
  photo,
  className = "",
  canvasClassName = "inset-0",
  label,
  ahead = NEAR,
}: {
  children: (state: SceneState) => ReactNode;
  fallback?: ReactNode;
  photo?: ReactNode;
  className?: string;
  /** Placement of the canvas layer; negative insets let the scene bleed past its box. */
  canvasClassName?: string;
  label?: string;
  /** How far below the screen, in px, loading starts. */
  ahead?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const supported = useWebGL();
  const still = useReducedMotionPref();
  const onPocket = usePocket();

  useEffect(() => {
    const el = ref.current;
    // Asked directly: during hydration `onPocket` still has the server's answer.
    if (!el || isPocket()) return;
    warmUp();
    const nearIO = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      nearIO.disconnect();
      (ahead > NEAR ? afterFirst() : Promise.resolve()).then(calm).then(() => setNear(true));
    }, { rootMargin: `${ahead}px 0px` });
    const activeIO = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "60px" });
    nearIO.observe(el);
    activeIO.observe(el);
    return () => {
      nearIO.disconnect();
      activeIO.disconnect();
    };
  }, [ahead, onPocket]);

  const use3D = supported && !failed && !onPocket;
  const show = use3D && ready;
  // Once the live scene covers it, the photograph leaves the page and its memory.
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setCovered(true), 1200);
    return () => {
      clearTimeout(t);
      setCovered(false);
    };
  }, [show]);

  return (
    <div ref={ref} className={`relative ${use3D || photo ? className : "w-full"}`} role={label ? "img" : undefined} aria-label={label}>
      {photo && !covered && <div aria-hidden={show || undefined} inert={show || undefined} className={`transition-opacity delay-150 duration-700 ${show ? "pointer-events-none opacity-0" : ""}`}>{photo}</div>}
      {fallback && (
        <div
          aria-hidden={show || undefined}
          inert={show || undefined}
          className={`transition-opacity duration-[900ms] ease-out ${show ? "pointer-events-none opacity-0" : "opacity-100"}`}
        >
          {fallback}
        </div>
      )}
      {use3D && near && (
        <div
          className={`absolute ${canvasClassName} transition-opacity duration-700 ${show ? "opacity-100" : "opacity-0"}`}
        >
          <SceneBoundary onError={() => setFailed(true)}>
            {children({ active, still, onReady: () => setReady(true) })}
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}
