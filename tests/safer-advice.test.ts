// Advice that could hurt someone or break the law is corrected on every page, whether the text comes from the code or from the editor.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { hidePlaceholders } from "../lib/placeholders.ts";
import { SAFER, SAFER_PARAGRAPHS, saferAdvice } from "../lib/safer-advice.ts";
import { p } from "../lib/data/content/pt.ts";
import { fallbackLocations } from "../lib/data/locations.ts";
import { fallbackPages } from "../lib/data/pages.ts";
import { fallbackPosts } from "../lib/data/posts.ts";
import { fallbackServicePlaces } from "../lib/data/service-places.ts";
import { fallbackServices } from "../lib/data/services.ts";

type Block = { _type: string; children: { text: string; marks?: string[] }[]; markDefs?: { _key: string; href: string }[] };
const text = (b: Block) => b.children.map((c) => c.text).join("");

/** Every text on a page, a paragraph with links or bold in it as one. */
function texts(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (!v || typeof v !== "object") return [];
  if ((v as Block)._type === "block") return [text(v as Block)];
  // sources are the writers' notes, and no page shows them
  return Object.entries(v).flatMap(([k, x]) => (k === "sources" ? [] : texts(x)));
}

const site = texts(hidePlaceholders({ fallbackPages, fallbackServices, fallbackLocations, fallbackServicePlaces, fallbackPosts }));
/** The text that Sanity started with, which still has the old advice. */
const seeded = ["01", "02"].flatMap((n) => JSON.parse(readFileSync(new URL(`../seed-export/docs-${n}.json`, import.meta.url), "utf8")));
const corrected = texts(hidePlaceholders(seeded));

const OLD = [...SAFER.map(([old]) => old), ...Object.keys(SAFER_PARAGRAPHS)];
const NEW = [...SAFER.map(([, now]) => now), ...Object.values(SAFER_PARAGRAPHS).map((md) => texts(p(md)).join(""))];

/** The texts that still hold an old line, other than inside its own new words. */
const left = (all: string[], i: number) => all.filter((t) => t.replaceAll(NEW[i], "").includes(OLD[i]));

test("no old line is left, in the built-in text or in the text that Sanity started with", () => {
  for (const [i, old] of OLD.entries()) {
    assert.deepEqual(left(site, i), [], `built-in: ${old}`);
    assert.deepEqual(left(corrected, i), [], `Sanity: ${old}`);
  }
});

test("a line is corrected once, however often it passes", () => {
  assert.deepEqual(hidePlaceholders(corrected), corrected);
  assert.deepEqual(hidePlaceholders(site), site);
});

test("a corrected line is in the built-in text too", () => {
  const used = NEW.filter((now) => corrected.some((t) => t.includes(now)));
  assert.ok(used.length >= 80, String(used.length));
  assert.deepEqual(used.filter((now) => !site.some((t) => t.includes(now))), []);
});

test("the new words hold none of the old ones, and nothing that would break a page's structured data", () => {
  for (const now of NEW) {
    assert.deepEqual(OLD.filter((_, i) => left([now], i).length), [], now);
    assert.equal(saferAdvice(now), now);
    assert.doesNotMatch(now, /["\\\n]/, now);
  }
});

test("nothing tells a reader to screen every vent, and advice to screen vents names the ones that must stay open", () => {
  assert.deepEqual(site.filter((t) => /screens? \(dryer|dryer and plumbing vents that lack|mesh for vents|(cap|cover|seal|screen) (all |any |open )?vents[ ,.]/i.test(t) && !/while animals may be inside|chicken wire strong enough/.test(t)), []);
  assert.ok(site.filter((t) => /Never add a screen or seal to a dryer vent/.test(t)).length >= 13);
});

test("no page gives the old time limit for a trapped animal without the day it ends", () => {
  const limit = site.filter((t) => /(released|euthani[sz]\w+|put down|death|decision)[^.]{0,60}within 24 hours|within 24 hours of capture/i.test(t));
  assert.deepEqual(limit.filter((t) => !t.includes("December 31, 2026") && !t.includes("Dec 31, 2026")), []);
});

test("links and bold words in a corrected paragraph keep their targets, and its place in a list is kept", () => {
  for (const [old, md] of Object.entries(SAFER_PARAGRAPHS)) {
    const out = saferAdvice({ _type: "block", _key: "a", style: "normal", listItem: "bullet", children: [{ text: old, marks: [] }], markDefs: [] }) as Block & { _key: string; listItem: string };
    assert.equal(out._key, "a");
    assert.equal(out.listItem, "bullet");
    assert.equal(out.markDefs?.length ?? 0, (md.match(/\]\(/g) ?? []).length);
    for (const m of out.markDefs ?? []) assert.ok(out.children.some((c) => c.marks?.includes(m._key)), m.href);
  }
});

test("an editor's own words stay as they are", () => {
  const theirs = [p("Cover the attic vents with mesh, and leave the dryer vent alone.")[0], "A bat in the room? Call the health department.", 5, null];
  assert.deepEqual(hidePlaceholders(theirs), theirs);
});
