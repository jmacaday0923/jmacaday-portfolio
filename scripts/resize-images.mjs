// Creates the WebP sizes that the exported pages ask for in src and srcset.
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "out";
const VARIANT = /\/images\/([\w-]+)-(\d+)\.webp/g;

async function firstExisting(paths) {
  for (const file of paths) {
    try {
      await access(file);
      return file;
    } catch {}
  }
  throw new Error(`No source image for ${paths[0]}`);
}

const files = await readdir(OUT_DIR, { recursive: true });
const variants = new Map();

for (const file of files.filter((name) => name.endsWith(".html"))) {
  const html = await readFile(path.join(OUT_DIR, file), "utf8");
  for (const [url, name, width] of html.matchAll(VARIANT)) {
    variants.set(url, { name, width: Number(width) });
  }
}

await Promise.all(
  [...variants].map(async ([url, { name, width }]) => {
    // Screenshots may be JPEG or PNG.
    const source = await firstExisting(
      ["jpg", "png"].map((ext) =>
        path.join(OUT_DIR, "images", `${name}.${ext}`),
      ),
    );
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(OUT_DIR, url));
  }),
);

console.log(`Created ${variants.size} image sizes`);
