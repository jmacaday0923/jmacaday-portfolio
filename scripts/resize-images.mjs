// Creates the WebP sizes and share images that the exported pages ask for.
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "out";
const VARIANT = /\/images\/([\w-]+)-(\d+)\.webp/g;
const SHARE = /\/images\/([\w-]+)-share\.jpg/g;

async function firstExisting(paths) {
  for (const file of paths) {
    try {
      await access(file);
      return file;
    } catch {}
  }
  throw new Error(`No source image for ${paths[0]}`);
}

// Screenshots may be JPEG or PNG.
const findSource = (name) =>
  firstExisting(
    ["jpg", "png"].map((ext) => path.join(OUT_DIR, "images", `${name}.${ext}`)),
  );

const files = await readdir(OUT_DIR, { recursive: true });
const variants = new Map();
const shares = new Map();

for (const file of files.filter((name) => name.endsWith(".html"))) {
  const html = await readFile(path.join(OUT_DIR, file), "utf8");
  for (const [url, name, width] of html.matchAll(VARIANT)) {
    variants.set(url, { name, width: Number(width) });
  }
  for (const [url, name] of html.matchAll(SHARE)) shares.set(url, name);
}

await Promise.all(
  [...variants].map(async ([url, { name, width }]) => {
    await sharp(await findSource(name))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(OUT_DIR, url));
  }),
);

await Promise.all(
  [...shares].map(async ([url, name]) => {
    await sharp(await findSource(name))
      .resize(1200, 630, { position: "top" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(OUT_DIR, url));
  }),
);

console.log(
  `Created ${variants.size} image sizes and ${shares.size} share images`,
);
