/** Folder of photographs of the 3D scenes, taken at phone, tablet and desktop size. */
const DIR = "/stills";

/** Window width, in px, from which the desktop photograph is used: where the layout around it turns wide. */
type Wide = 1024 | 1280;

/**
 * A photograph of a 3D scene. Phones and tablets keep it; elsewhere it fills the first moments,
 * from the same viewpoint, until the live scene takes over.
 */
export function Still({ name, className = "", wide = 1024 }: { name: string; className?: string; wide?: Wide }) {
  return (
    <picture className="contents">
      <source media={`(min-width: ${wide}px)`} srcSet={`${DIR}/${name}-wide.webp`} />
      <source media="(min-width: 640px)" srcSet={`${DIR}/${name}-tablet.webp`} />
      <img src={`${DIR}/${name}-phone.webp`} alt="" loading="lazy" decoding="async" draggable={false} className={`absolute inset-0 h-full w-full object-cover ${className}`} />
    </picture>
  );
}

/** A photograph that only exists at desktop size; smaller screens show something else in its place. */
export function WideStill({ name, className = "" }: { name: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`${DIR}/${name}-wide.webp`} alt="" loading="lazy" decoding="async" draggable={false} className={`hidden h-full w-full object-cover lg:block ${className}`} />;
}
