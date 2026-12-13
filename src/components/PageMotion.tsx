"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

/** Lifts a curtain off each newly opened page, and turns movement off for visitors who ask for less of it. */
export function PageMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [seen, setSeen] = useState({ pathname, visits: 0 });
  if (seen.pathname !== pathname) setSeen({ pathname, visits: seen.visits + 1 });
  return (
    <MotionConfig reducedMotion="user">
      {children}
      {seen.visits > 0 && (
        <div key={seen.visits} aria-hidden className="page-wipe">
          <span />
          <span />
        </div>
      )}
    </MotionConfig>
  );
}
