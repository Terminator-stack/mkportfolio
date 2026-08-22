"use client";

import Image from "next/image";
import { User } from "lucide-react";
import { useState } from "react";

/**
 * Loads /public/images/<src>. Falls back to a styled placeholder
 * until the real photo/video asset is dropped into that path.
 */
export function PhotoFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-white/10 via-surface-2 to-black noise-grid ${className}`}
      >
        <User className="h-16 w-16 text-white/15" strokeWidth={1} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 1024px) 100vw, 50vw"
      onError={() => setErrored(true)}
      className={`object-cover object-top ${className}`}
    />
  );
}
