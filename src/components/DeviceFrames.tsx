import Image from "next/image";
import { Lock } from "lucide-react";

/**
 * A macOS-style browser window around a project screenshot.
 * When `fullPage` is given, hovering the parent `.group` slowly scrolls
 * the tall capture from top to bottom, like scrolling the real site.
 */
export function BrowserFrame({
  src,
  fullPage,
  alt,
  url,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: {
  src: string;
  fullPage?: string;
  alt: string;
  url?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0d] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-3.5 py-2.5">
        <div className="flex shrink-0 gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        {url && (
          <div className="mx-auto flex min-w-0 max-w-[70%] items-center gap-1.5 rounded-md bg-black/50 px-3 py-1 text-[11px] text-white/55">
            <Lock className="h-3 w-3 shrink-0 text-accent" />
            <span className="truncate font-mono">{url}</span>
          </div>
        )}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        <Image
          src={fullPage ?? src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={
            fullPage
              ? "object-cover object-top transition-[object-position] duration-[6000ms] ease-in-out group-hover:object-bottom"
              : "object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          }
        />
      </div>
    </div>
  );
}

/** A slim phone mockup for mobile screenshots. */
export function PhoneFrame({
  src,
  alt,
  className = "",
  sizes = "200px",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`rounded-[1.6rem] border border-white/15 bg-[#0b0b0b] p-1.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] ${className}`}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.25rem] bg-black">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <span className="absolute left-1/2 top-1.5 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}
