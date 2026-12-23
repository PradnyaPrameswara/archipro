/**
 * Responsive attributes for a photograph in public/. Server only: it reads the
 * file. Islands receive the result as a prop.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { imageMetadata } from "astro/assets/utils";

import { withBase } from "@/lib/url";

export interface ResponsiveImage {
  src: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
}

const publicDirectory = join(process.cwd(), "public");

/**
 * The height comes from the file: with `sizes="auto"` browsers lay the image
 * out from the declared ratio, so a wrong one shifts the page. A 960px variant
 * (`name-960.webp`) next to the original becomes the small `srcset` entry.
 */
export async function responsiveImage(src: string, displayWidth?: number, lazy = true): Promise<ResponsiveImage> {
  const { width, height } = await imageMetadata(readFileSync(join(publicDirectory, src)), src);

  const shownWidth = displayWidth ?? width;

  const image = { src: withBase(src), width: shownWidth, height: Math.round((shownWidth * height) / width) };

  const small = src.replace(/\.webp$/, "-960.webp");

  if (!existsSync(join(publicDirectory, small))) return image;

  return {
    ...image,
    srcSet: `${withBase(small)} 960w, ${withBase(src)} ${width}w`,
    sizes: lazy ? "auto, 100vw" : "100vw",
  };
}
