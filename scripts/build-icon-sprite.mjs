/*
 * Draws every icon in lib/sprite-icons.ts once, as a <symbol> in public/icons.svg, with the
 * exact shapes lucide-react would draw, and writes lib/icon-sprite.ts with the sprite's address
 * (a content hash in the query, so browsers can keep it for a year and a new icon set is a new URL).
 * Runs before every build; the output is committed too, so dev works without running it.
 * The symbols carry no fill or stroke, so each icon still takes its color, fill and stroke
 * width from the <svg> around its <use>, as it did before.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const esm = join(dirname(require.resolve("lucide-react")), "..", "esm");
const index = readFileSync(join(esm, "lucide-react.mjs"), "utf8");

const names = [...readFileSync(join(root, "lib/sprite-icons.ts"), "utf8").matchAll(/^\s+"([A-Za-z0-9]+)",$/gm)].map((m) => m[1]);
if (!names.length) throw new Error("build-icon-sprite: no icon names found in lib/sprite-icons.ts");

const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const kebab = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Za-z])([0-9])/g, "$1-$2").toLowerCase();

const symbols = [];
for (const name of names) {
  const line = index.split("\n").find((l) => new RegExp(`default as ${name}[ ,]`).test(l) || new RegExp(`default as ${name} }`).test(l));
  const file = line?.match(/from '(\.\/icons\/[^']+)'/)?.[1];
  if (!file) throw new Error(`build-icon-sprite: lucide-react has no icon called ${name}`);
  const { __iconData } = await import(pathToFileURL(join(esm, file)).href);
  const size = __iconData.size ?? 24;
  const body = __iconData.node
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).filter(([k]) => k !== "key").map(([k, v]) => `${k}="${esc(v)}"`).join(" ")}/>`)
    .join("");
  symbols.push(`<symbol id="${kebab(name)}" viewBox="0 0 ${size} ${size}">${body}</symbol>`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>\n`;
writeFileSync(join(root, "public/icons.svg"), svg);
const hash = createHash("sha1").update(svg).digest("hex").slice(0, 10);
writeFileSync(
  join(root, "lib/icon-sprite.ts"),
  `/* Made by scripts/build-icon-sprite.mjs: do not edit. */\nexport const ICON_SPRITE = "/icons.svg?v=${hash}";\n`,
);
console.log(`build-icon-sprite: ${names.length} icons, ${svg.length} bytes, v=${hash}`);
