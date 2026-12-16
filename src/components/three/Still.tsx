/** Folder of photographs of the 3D scenes, taken at phone, tablet and desktop size. */
const DIR = "/stills";

/** Window width, in px, from which the desktop photograph is used: where the layout around it turns wide. */
type Wide = 1024 | 1280;

/**
 * A photograph of a 3D scene, shown on phones, tablets and slower computers in place of the live one: the same
 * picture without the graphics work that makes scrolling stutter there. Hidden, and never downloaded, elsewhere.
 */
export function Still({ name, className = "", wide = 1024 }: { name: string; className?: string; wide?: Wide }) {
  return (
    <picture className="hidden pocket:contents">
      <source media={`(min-width: ${wide}px)`} srcSet={`${DIR}/${name}-wide.webp`} />
      <source media="(min-width: 640px)" srcSet={`${DIR}/${name}-tablet.webp`} />
      <img src={`${DIR}/${name}-phone.webp`} alt="" loading="lazy" decoding="async" draggable={false} className={`absolute inset-0 h-full w-full object-cover ${className}`} />
    </picture>
  );
}

/** A photograph that only exists at desktop size; smaller screens show something else in its place. */
export function WideStill({ name, className = "" }: { name: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`${DIR}/${name}-wide.webp`} alt="" loading="lazy" decoding="async" draggable={false} className={`hidden h-full w-full object-cover lite-wide:block ${className}`} />;
}
