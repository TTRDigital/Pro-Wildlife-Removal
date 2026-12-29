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
/** Phone widths aim under these sizes (TTR-6051): a hero on a phone asks for the 640 copy (a 412 px phone at 1.75x), a full-width
 *  picture for the 750. A detailed photo (grass, a cage's wires) was up to 155 KB at 640 and 250 KB at 828, which held
 *  snake-removal's largest paint at 3.1 s and its phone score at 93. Computers' wider copies keep quality 74. */
const PHONE_MAX = { 384: 45_000, 640: 80_000, 750: 110_000, 828: 110_000 };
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
    // A phone's copy stays under its PHONE_MAX (TTR-5655, TTR-6051). Only the detailed photos step down in quality, never below 40;
    // the same picture, size and crop, and computers' wider copies keep quality 74.
    const max = PHONE_MAX[w];
    for (const q of [66, 58, 52, 46, 40]) {
      if (!max || out.length <= max) break;
      out = await encode(q);
    }
    await writeFile(target, out);
    made++;
  }
}
console.log(`[images] ${files} photos, ${made} WebP files written to public/_img`);
