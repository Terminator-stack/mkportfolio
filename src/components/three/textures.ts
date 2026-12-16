"use client";

import { useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { calm } from "./hooks";

/**
 * Loads pictures decoded away from the page's own thread, so handing them to the graphics card takes a moment
 * instead of a stutter. Browsers that cannot do that fall back to the plain loader.
 */
class PictureLoader extends THREE.Loader<THREE.Texture> {
  load(url: string, onLoad: (t: THREE.Texture) => void, _?: unknown, onError?: (e: unknown) => void) {
    this.read(url)
      .catch(() => new THREE.TextureLoader().loadAsync(url))
      // The scene builds itself the moment its last picture arrives: let that fall between two scrolls.
      .then(async (t) => {
        await calm();
        onLoad(t);
      })
      .catch((e) => onError?.(e));
  }
  private async read(url: string) {
    const answer = await fetch(url);
    if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
    // Bitmaps cannot be turned over on upload, so it is done here.
    const image = await createImageBitmap(await answer.blob(), { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
    const t = new THREE.Texture(image);
    t.flipY = false;
    t.needsUpdate = true;
    return t;
  }
}

type Loaded<T> = T extends string ? THREE.Texture : THREE.Texture[];

/** Like drei's, without its upload of every picture in one go: `Stage` does that bit by bit. */
export function useTexture<T extends string | string[]>(urls: T, setup?: (t: Loaded<T>) => void) {
  const list: string[] = typeof urls === "string" ? [urls] : urls;
  const loaded = useLoader(PictureLoader, list);
  const result = (typeof urls === "string" ? loaded[0] : loaded) as Loaded<T>;
  // Before the first frame, so colours and tiling are right from the start.
  useMemo(() => setup?.(result), [result, setup]);
  return result;
}
