/*
 * Makes WebP copies of every photo in public/images at the widths next/image
 * asks for (see lib/image-loader.ts), into public/_img. Runs before
 * `next build`; files that already exist and are newer than the source are
 * skipped, so repeat builds are fast.
 */
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// deviceSizes + imageSizes from next.config.ts.
// 750: a 412px phone at 1.75x (Lighthouse's mobile device) needs 721px for a full-width hero; 828 was 15% wider (TTR-2516).
const WIDTHS = [96, 256, 384, 640, 750, 828, 1200, 1920];
const SRC = path.resolve("public/images");
/** Phone widths (up to 828 px) aim under 190 KB, below the 200 KB TTR OS and PageSpeed treat as heavy. */
const PHONE_MAX = 190_000;
const OUT = path.resolve("public/_img/images");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) yield full;
  }
}

let made = 0;
let files = 0;
for await (const file of walk(SRC)) {
  files++;
  const rel = path.relative(SRC, file).replace(/\.(jpe?g|png|webp)$/i, "");
  const srcTime = (await stat(file)).mtimeMs;
  const meta = await sharp(file).metadata();
  await mkdir(path.dirname(path.join(OUT, rel)), { recursive: true });
  for (const w of WIDTHS) {
    const target = path.join(OUT, `${rel}-${w}.webp`);
    const existing = await stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= srcTime) continue;
    // Never upscale: widths above the original get the original size.
    const encode = (quality) => sharp(file).rotate().resize({ width: Math.min(w, meta.width ?? w), withoutEnlargement: true }).webp({ quality, effort: 5 }).toBuffer();
    let out = await encode(74);
    // A phone's copy stays under PHONE_MAX (TTR-5655: a detailed snake photo was 211 KB at 750 and 828 px). Only the few very
    // detailed photos step down in quality; the same picture and crop, and computers' wider copies keep quality 74.
    for (const q of [66, 58]) {
      if (w > 828 || out.length <= PHONE_MAX) break;
      out = await encode(q);
    }
    await writeFile(target, out);
    made++;
  }
}
console.log(`[images] ${files} photos, ${made} WebP files written to public/_img`);
