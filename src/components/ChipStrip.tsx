"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useRef, type ReactNode } from "react";

/** Row of choices: one line to swipe along on phones, wrapped on wider screens. The cream pill slides to the chosen one. */
export function ChipStrip({
  label,
  items,
  active,
  onPick,
  className = "",
}: {
  label: string;
  items: { key: string; content: ReactNode }[];
  active: number;
  onPick: (index: number) => void;
  className?: string;
}) {
  const pill = useId();
  const strip = useRef<HTMLDivElement>(null);

  // Bring the chosen chip to the middle of the row, whether it was tapped or opened from a link.
  useEffect(() => {
    const row = strip.current;
    const chip = row?.children[active] as HTMLElement | undefined;
    if (row && chip && row.scrollWidth > row.clientWidth)
      row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div className={`chip-strip ${className}`}>
      <div ref={strip} role="group" aria-label={label} className="no-scrollbar relative -mx-6 flex gap-2.5 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {items.map((item, i) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={i === active}
            onClick={() => onPick(i)}
            className={`relative isolate flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-5 text-sm font-semibold transition-colors ${
              i === active ? "border-transparent text-black" : "border-white/10 bg-surface-2 text-muted hover:border-white/25 hover:text-white"
            }`}
          >
            {i === active && (
              <motion.span
                layoutId={pill}
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
                className="absolute -inset-px -z-10 rounded-full bg-[#EFEBE3]"
              />
            )}
            {item.content}
          </button>
        ))}
      </div>
    </div>
  );
}
