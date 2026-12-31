/**
 * Photo swaps seed plan (TTR-6226 for Pro Wildlife; the same shape as Alpha's, Capital's and Diamond's): for each built-in page, the site photos its content
 * shows, in order, from the built-in copy (lib/data) the pages fall back to, so TTR OS can seed each page's photoSwaps document with them. Read only; it
 * writes content/photo-swaps-plan.json.
 *   node --experimental-strip-types --no-warnings scripts/photo-swaps-plan.ts
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { fallbackPages } from "../lib/data/pages.ts";
import { fallbackServices } from "../lib/data/services.ts";
import { fallbackLocations } from "../lib/data/locations.ts";
import { areaPath } from "../lib/location-urls.ts";
import { photosOn } from "../lib/photo-swaps.ts";

const KEY_PATH: Record<string, string> = { home: "/", about: "/about-us/", howWeWork: "/how-we-work/", serviceArea: "/service-areas/", contact: "/contact-us/",
  services: "/services/", privacy: "/privacy-policy/", terms: "/terms-of-service/" };
const pages: Record<string, unknown[]> = {};
for (const [k, path] of Object.entries(KEY_PATH)) if ((fallbackPages as Record<string, unknown>)[k]) pages[path] = [(fallbackPages as Record<string, unknown>)[k]];
for (const s of fallbackServices) pages[`/services/${s.slug}/`] = [s];
for (const l of fallbackLocations) pages[`/${areaPath(l.path)}/`] = [l];
const plan: Record<string, { from: string; file: string }[]> = {};
for (const [path, values] of Object.entries(pages).sort(([a], [b]) => a.localeCompare(b))) {
  const photos = photosOn(...values);
  if (photos.length) plan[path] = photos.map((src) => ({ from: src, file: src }));
}
mkdirSync("content", { recursive: true });
writeFileSync("content/photo-swaps-plan.json", JSON.stringify(plan, null, 1) + "\n");
console.log(`${Object.keys(plan).length} pages, ${Object.values(plan).reduce((n, l) => n + l.length, 0)} photos`);
