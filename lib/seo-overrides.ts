/**
 * SEO fields kept in this repo instead of the CMS (seo/overrides.json): title, description, canonical, structured data
 * and missing alt text, by page address. For the pages whose content is in the code, and for what the CMS doesn't hold.
 * TTR OS writes the file by pull request; an empty file changes nothing. Never the words, pictures or layout on a page.
 */
import file from "../seo/overrides.json" with { type: "json" };
import { parseCustomSchema } from "./custom-schema.ts";
import { pageKey } from "./page-key.ts";

type Node = Record<string, unknown>;
export type SeoOverride = {
  title?: string;
  description?: string;
  canonical?: string;
  /** All of the page's structured data as one JSON text: printed in place of every block the site prints on that page. */
  jsonLd?: string;
  /** Alt text by picture address, as the page prints it (or as the CMS stores it). */
  alt?: Record<string, string>;
};
export type SeoOverrides = { version: number; note?: string; pages: Record<string, SeoOverride> };

export const overrides: SeoOverrides = file;

/** The page's entry, with or without the slash at the end of its address. */
export function overrideFor(path: string, from: SeoOverrides = overrides): SeoOverride {
  const key = pageKey(path);
  return Object.entries(from.pages).find(([p]) => pageKey(p) === key)?.[1] ?? {};
}

/** The structured data an entry holds, or null when it has none or it isn't valid: the page then keeps its own. */
export function overrideSchema(entry: SeoOverride): Node | Node[] | null {
  if (!entry.jsonLd) return null;
  try {
    const v: unknown = JSON.parse(entry.jsonLd);
    const blocks = Array.isArray(v) ? v : [v];
    // Each block on its own, since a page's list can mix single blocks and @graph ones.
    return blocks.length && blocks.every((b) => parseCustomSchema(JSON.stringify(b))) ? (v as Node | Node[]) : null;
  } catch {
    return null;
  }
}

/** The pages (as pageKey) whose structured data comes from the file, so the site's own blocks stay off them. */
export const pagesWithSchema = (from: SeoOverrides = overrides): string[] =>
  Object.entries(from.pages).flatMap(([path, entry]) => (overrideSchema(entry) ? [pageKey(path)] : []));

/** The same photo under any of its addresses: the original, the resized WebP copies and Sanity's (lib/image-loader.ts). */
export function pictureKey(src: string): string {
  const path = src.replace(/^https?:\/\/[^/]+/, "").replace(/[?#].*$/, "");
  if (path.startsWith("/_img/")) return path.slice("/_img".length).replace(/-\d+\.webp$/, "");
  if (path.startsWith("/_sanity/")) return path.slice("/_sanity".length);
  return path.startsWith("/images/") && !/^https?:\/\/cdn\.sanity\.io\//.test(src) ? path.replace(/\.(jpe?g|png|webp)$/i, "") : path;
}

/**
 * CMS content with the file's alt text on the pictures ({ src, alt }) that have none. A picture's own alt text always
 * stays. By picture, not by page: the text says what the photo shows, wherever it is used.
 */
export function fillMissingAlt<T>(content: T, from: SeoOverrides = overrides): T {
  const texts = new Map(Object.values(from.pages).flatMap((e) => Object.entries(e.alt ?? {}).map(([src, alt]) => [pictureKey(src), alt] as const)));
  if (!texts.size) return content;
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (!v || typeof v !== "object") return v;
    const out = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    if (typeof out.src === "string" && out.alt == null) {
      const alt = texts.get(pictureKey(out.src));
      if (alt) out.alt = alt;
    }
    return out;
  };
  return walk(content) as T;
}
