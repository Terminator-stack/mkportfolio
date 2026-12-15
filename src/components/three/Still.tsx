/** Folder of photographs of the 3D scenes, taken at phone and tablet size. */
const DIR = "/stills";

/**
 * A photograph of a 3D scene, shown on phones and tablets in place of the live one: the same picture
 * without the graphics work that makes scrolling stutter there. Hidden, and never downloaded, elsewhere.
 */
export function Still({ name, className = "" }: { name: string; className?: string }) {
  return (
    <picture className="hidden pocket:contents">
      <source media="(min-width: 640px)" srcSet={`${DIR}/${name}-tablet.webp`} />
      <img src={`${DIR}/${name}-phone.webp`} alt="" loading="lazy" decoding="async" draggable={false} className={`absolute inset-0 h-full w-full object-cover ${className}`} />
    </picture>
  );
}
