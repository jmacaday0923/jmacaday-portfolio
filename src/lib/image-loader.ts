import type { ImageLoaderProps } from "next/image";

// scripts/resize-images.mjs creates these files after the build.
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return src.replace(/\.\w+$/, `-${width}.webp`);
}
