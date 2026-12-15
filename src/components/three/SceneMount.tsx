"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { isPocket, usePocket, useReducedMotionPref, useWebGL } from "./hooks";

export interface SceneState {
  /** False while off screen, so the scene stops rendering. */
  active: boolean;
  /** The visitor asked for reduced motion: draw a still scene. */
  still: boolean;
  onReady: () => void;
}

/** Shared by every lit scene, fetched once the page is idle so the first one does not wait on the network. */
const WARM = ["/hdri/studio_512.hdr"];
let warmed = false;
function warmUp() {
  if (warmed || typeof window === "undefined") return;
  warmed = true;
  const go = () => {
    WARM.forEach((url) => fetch(url, { priority: "low" } as RequestInit).catch(() => {}));
    // The three.js bundle itself: start parsing it before any scene asks for it.
    import("./Stage").catch(() => {});
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 2500 });
  else setTimeout(go, 1200);
}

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
 * Loads a 3D scene only when it is about to scroll into view, pauses it off
 * screen, and shows `fallback` until it is ready or if WebGL is unavailable.
 * Phones and tablets never load the scene: they get `pocket`, or the fallback when there is none.
 */
export function SceneMount({
  children,
  fallback,
  pocket,
  className = "",
  canvasClassName = "inset-0",
  label,
  ahead = 1600,
}: {
  children: (state: SceneState) => ReactNode;
  fallback?: ReactNode;
  /** Stand-in for phones and tablets. Must hide itself elsewhere with the `pocket` CSS variant. */
  pocket?: ReactNode;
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
    const nearIO = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: `${ahead}px 0px` });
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

  return (
    <div ref={ref} className={`relative ${use3D || (onPocket && pocket) ? className : "w-full"}`} role={label ? "img" : undefined} aria-label={label}>
      {pocket}
      {fallback && (
        <div
          aria-hidden={show || undefined}
          inert={show || undefined}
          className={`transition-[opacity,filter] duration-[900ms] ease-out ${pocket ? "pocket:hidden" : ""} ${show ? "pointer-events-none opacity-0 blur-sm" : "opacity-100"}`}
        >
          {fallback}
        </div>
      )}
      {use3D && near && (
        <div
          className={`absolute ${canvasClassName} transition-[opacity,filter,transform] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            show ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-md scale-[1.03]"
          }`}
        >
          <SceneBoundary onError={() => setFailed(true)}>
            {children({ active, still, onReady: () => setReady(true) })}
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}
