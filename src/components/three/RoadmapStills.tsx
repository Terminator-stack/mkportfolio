"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { ROADMAP } from "@/data/roadmap";
import { Still } from "./Still";

/** One stop of the desk. It slides in over the one before, so the picture never dips to black between two. */
function Stop({ i, travel }: { i: number; travel: MotionValue<number> }) {
  const opacity = useTransform(travel, [i - 0.85, i - 0.35, i + 1, i + 1.01], [0, 1, 1, 0]);
  // Photographs that are fully covered or still to come are not drawn at all.
  const visibility = useTransform(travel, (t) => (t > i - 0.86 && t < i + 1.01 ? "visible" : "hidden"));
  const x = useTransform(travel, [i - 1, i, i + 1], ["14%", "0%", "-9%"]);
  const scale = useTransform(travel, [i - 1, i, i + 1], [1.16, 1.04, 1.16]);
  return (
    <motion.div style={i ? { opacity, x, scale, visibility } : { x, scale, visibility }} className="absolute inset-0 will-change-transform">
      <Still name={`step-${i + 1}`} />
    </motion.div>
  );
}

/** The roadmap desk as photographs: on phones and tablets, and until the live one is ready. Pictures of each stop that follow the scroll. */
export function RoadmapStills({ travel }: { travel: MotionValue<number> }) {
  return (
    <div className="absolute inset-x-0 bottom-[290px] top-0 overflow-hidden sm:bottom-[360px] lg:bottom-0">
      {ROADMAP.map((step, i) => (
        <Stop key={step.title} i={i} travel={travel} />
      ))}
    </div>
  );
}
