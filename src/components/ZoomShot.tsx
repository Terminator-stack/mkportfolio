"use client";

import { X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

/** Opens a screenshot over the whole screen, larger than the window on phones so it can be dragged around and read. */
export function ZoomShot({ src, alt, children, className = "" }: { src: string; alt: string; children: ReactNode; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const phoneShot = src.includes("mobile");

  function open() {
    setOpened(true);
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  }
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" onClick={open} aria-label={`Enlarge: ${alt}`} className={className}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        data-lenis-prevent
        onClose={() => (document.documentElement.style.overflow = "")}
        className="zoom-shot m-0 h-dvh max-h-none w-screen max-w-none bg-[#080808]/95 p-0 text-white backdrop:bg-black/60"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 py-2 pl-6 pr-3">
            <p className="truncate text-sm font-medium text-white/80">{alt}</p>
            <button type="button" onClick={close} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15">
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
          <div onClick={(e) => e.target === e.currentTarget && close()} className="grid flex-1 overflow-auto overscroll-contain p-4 md:p-8">
            {opened && (
              // Shown at its own size and only after a tap, so the image optimiser is not needed.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src.replace(/\.jpg$/, ".webp")} alt={alt} className={`m-auto rounded-lg border border-white/10 ${phoneShot ? "max-h-[calc(100dvh-6.5rem)] w-auto" : "w-[240vw] max-w-none sm:w-[150vw] lg:w-full lg:max-w-[1400px]"}`} />
            )}
          </div>
          {!phoneShot && <p className="pb-4 text-center text-xs text-white/55 lg:hidden">Drag to move around the screenshot</p>}
        </div>
      </dialog>
    </>
  );
}
