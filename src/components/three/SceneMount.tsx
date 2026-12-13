"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotionPref, useWebGL } from "./hooks";

export interface SceneState {
  /** False while off screen, so the scene stops rendering. */
  active: boolean;
  /** The visitor asked for reduced motion: draw a still scene. */
  still: boolean;
  onReady: () => void;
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
 */
export function SceneMount({
  children,
  fallback,
  className = "",
  canvasClassName = "inset-0",
  label,
}: {
  children: (state: SceneState) => ReactNode;
  fallback?: ReactNode;
  className?: string;
  /** Placement of the canvas layer; negative insets let the scene bleed past its box. */
  canvasClassName?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const supported = useWebGL();
  const still = useReducedMotionPref();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearIO = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "500px" });
    const activeIO = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "60px" });
    nearIO.observe(el);
    activeIO.observe(el);
    return () => {
      nearIO.disconnect();
      activeIO.disconnect();
    };
  }, []);

  const use3D = supported && !failed;
  const show = use3D && ready;

  return (
    <div ref={ref} className={`relative ${use3D ? className : "w-full"}`} role={label ? "img" : undefined} aria-label={label}>
      {fallback && (
        <div
          aria-hidden={show || undefined}
          inert={show || undefined}
          className={`transition-opacity duration-700 ${show ? "pointer-events-none opacity-0" : "opacity-100"}`}
        >
          {fallback}
        </div>
      )}
      {use3D && near && (
        <div className={`absolute ${canvasClassName} transition-opacity duration-1000 ${show ? "opacity-100" : "opacity-0"}`}>
          <SceneBoundary onError={() => setFailed(true)}>
            {children({ active, still, onReady: () => setReady(true) })}
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}
