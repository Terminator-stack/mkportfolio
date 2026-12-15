/** The "MK" brand mark, used wherever the site needs a small identity badge. */
export function Monogram({ className = "h-10 w-10 text-lg" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[radial-gradient(120%_120%_at_30%_0%,#1f1f1f,#0b0b0b)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${className}`}
    >
      <span className="font-[family-name:var(--font-serif)] italic leading-none tracking-tight text-accent-light">MK</span>
    </span>
  );
}
