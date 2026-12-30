import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { spriteIcons } from "../lib/sprite-icons.ts";

// TTR-6051: icons come from one sprite (public/icons.svg) placed with <use>; these keep the list,
// the components and the sprite in step, and keep lucide-react's drawings out of the pages.
const root = join(import.meta.dirname, "..");
const kebab = (n: string) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Za-z])([0-9])/g, "$1-$2").toLowerCase();

test("every listed icon has a component and a symbol in the sprite", () => {
  const components = readFileSync(join(root, "components/ui/lucide.tsx"), "utf8");
  const sprite = readFileSync(join(root, "public/icons.svg"), "utf8");
  for (const name of spriteIcons) {
    assert.match(components, new RegExp(`export const ${name} = make\\("${name}"\\);`), `${name} has no component`);
    assert.ok(sprite.includes(`<symbol id="${kebab(name)}" viewBox="0 0 24 24">`), `${name} is missing from public/icons.svg`);
  }
  assert.equal((components.match(/= make\(/g) ?? []).length, spriteIcons.length, "a component is not in lib/sprite-icons.ts");
});

test("the sprite's symbols set no colour or stroke of their own, so each icon keeps its own", () => {
  const sprite = readFileSync(join(root, "public/icons.svg"), "utf8");
  assert.doesNotMatch(sprite, /\b(stroke|stroke-width|class|style)=/);
  // lucide itself fills a few dots (the tag's hole) with the icon's own colour; nothing else sets a fill
  assert.deepEqual([...new Set(sprite.match(/\bfill="[^"]*"/g))], ['fill="currentColor"']);
});

test("the site's pages and components don't import lucide-react directly", () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|jsx?)$/.test(f) ? [p] : [];
    });
  const offenders = ["app", "components"].flatMap((d) => walk(join(root, d))).filter((f) => /from ["']lucide-react["']/.test(readFileSync(f, "utf8")));
  assert.deepEqual(offenders, []);
});
