"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

const THEMES = [
  { id: "lime", label: "Lime 60-30-10", swatch: "#80C200" },
  { id: "emerald", label: "Emerald", swatch: "#1e6b37" },
  { id: "wattle", label: "Wattle", swatch: "#ccda47" },
  { id: "kiaki", label: "Kiaki Orange", swatch: "#f2b759" },
  { id: "mint", label: "The Mint", swatch: "#00a19b" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

function isThemeId(value: string | null): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getThemeSnapshot(): ThemeId {
  const stored = window.localStorage.getItem("site-theme");
  return isThemeId(stored) ? stored : "lime";
}

function getServerSnapshot(): ThemeId {
  return "lime";
}

export function ThemeToggle({
  size = "default",
}: {
  size?: "default" | "compact";
}) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerSnapshot
  );
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function selectTheme(id: ThemeId) {
    window.localStorage.setItem("site-theme", id);
    window.dispatchEvent(new StorageEvent("storage"));
    setOpen(false);
  }

  const isCompact = size === "compact";
  const active = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Choose color theme"
        className={`flex shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-accent/50 ${
          isCompact ? "h-8 w-8" : "h-10 w-10"
        }`}
      >
        <span
          aria-hidden
          className="rounded-full"
          style={{
            backgroundColor: active.swatch,
            width: isCompact ? 14 : 16,
            height: isCompact ? 14 : 16,
            boxShadow: `0 0 8px ${active.swatch}99`,
          }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full z-50 mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/90 p-3 backdrop-blur-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)]"
          >
            {THEMES.map((t) => {
              const isActive = t.id === theme;
              return (
                <button
                  key={t.id}
                  onClick={() => selectTheme(t.id)}
                  aria-label={t.label}
                  title={t.label}
                  className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 transition-transform hover:scale-110"
                  style={{ backgroundColor: t.swatch }}
                >
                  {isActive && <Check className="h-4 w-4 text-black/70" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
