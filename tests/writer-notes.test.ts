// Notes that writers left in the text never reach a page, whether the text comes from the code or from the editor.
import { test } from "node:test";
import assert from "node:assert/strict";
import { hidePlaceholders } from "../lib/placeholders.ts";
import { PARAGRAPHS, REMOVED, REWORDED, REWRITTEN } from "../lib/writer-notes.ts";
import { fallbackLocations } from "../lib/data/locations.ts";
import { fallbackPages } from "../lib/data/pages.ts";
import { fallbackPosts } from "../lib/data/posts.ts";
import { fallbackServicePlaces } from "../lib/data/service-places.ts";
import { fallbackServices } from "../lib/data/services.ts";

type Block = { _type: string; _key?: string; style?: string; listItem?: string; children: { text: string; marks?: string[] }[]; markDefs?: { _key: string; href: string }[] };
// The shape Sanity returns: keys on every block, and a list item where the text is in a list
const block = (text: string, more: Partial<Block> = {}): Block => ({ _type: "block", _key: "k1", style: "normal", children: [{ text, marks: [] }], markDefs: [], ...more });
const text = (b: Block) => b.children.map((c) => c.text).join("");

/** Every text on a page, a paragraph with links or bold in it as one. */
function texts(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (!v || typeof v !== "object") return [];
  if ((v as Block)._type === "block") return [text(v as Block)];
  return Object.values(v).flatMap(texts);
}

const NOTE = /\bSEO\b|keyword|the phrase|site search|’s sitemap|the sitemap|internal (links?|resources?)|meta (title|description)|word count|search relevance|\bsearchers|pillar resource|Reddit search|\[PLACEHOLDER/i;

test("no page or article shows a writer's note", () => {
  const site = hidePlaceholders({ fallbackPages, fallbackServices, fallbackLocations, fallbackServicePlaces, fallbackPosts });
  assert.deepEqual(texts(site).filter((t) => NOTE.test(t)), []);
});

test("every bat article gives Florida's dates, and none ties exclusion to the age of the pups", () => {
  const posts = hidePlaceholders(fallbackPosts).map((post) => ({ slug: post.slug, all: texts(post).join("\n") }));
  const guides = posts.filter((post) => /\bbats?\b/.test(post.slug.replaceAll("-", " ")) && /exclu/i.test(post.all));
  assert.ok(guides.length >= 9, String(guides.length));
  for (const { slug, all } of guides) assert.match(all, /April 16 (to|through|and) August 14|August 15 to April 15/, slug);
  const wrong = /if (pups|juveniles) are present|pups are old enough|only when pups|pups are fledging|until young have fledged|bat[- ](specific|exclusion) (licens|credential)/i;
  for (const { slug, all } of posts) assert.doesNotMatch(all, wrong, slug);
});

test("no line here adds or takes out the word \"humane\", so a change to that wording fits before or after this one", () => {
  const lines = [...REWORDED.flat(), ...Object.entries(REWRITTEN).flat(), ...REMOVED, ...PARAGRAPHS];
  assert.deepEqual(lines.filter((line) => /humane/i.test(line)), []);
});

test("each line is replaced in the middle of a text, and the new text holds no old line", () => {
  for (const [old, now] of REWORDED) {
    const [out] = hidePlaceholders([block(`Before.${old} After.`)]);
    assert.ok(!text(out).includes(old), old);
    if (now) assert.ok(text(out).includes(now), old);
    assert.equal(hidePlaceholders(now), now, now);
  }
});

test("a rewritten paragraph keeps its place in a list, and each link in it has a target", () => {
  for (const old of Object.keys(REWRITTEN)) {
    const [out] = hidePlaceholders([block(old, { listItem: "bullet" })]);
    assert.notEqual(text(out), old);
    assert.equal(out.listItem, "bullet");
    assert.equal(out._key, "k1");
    const targets = (out.markDefs ?? []).map((m) => m._key);
    for (const c of out.children) for (const m of c.marks ?? []) assert.ok(m === "strong" || targets.includes(m), m);
  }
});

test("whole paragraphs go, and a paragraph set as a heading becomes one again", () => {
  for (const old of [...REMOVED, "Meta description: Any text."]) assert.deepEqual(hidePlaceholders([block(old), block("Stays.")]).map(text), ["Stays."]);
  for (const old of PARAGRAPHS) assert.equal(hidePlaceholders([block(old, { style: "h4" })])[0].style, "normal");
});

test("text that an editor has changed stays exactly as it is", () => {
  const theirs = { title: "Bait", excerpt: "Keep bait away from pets.", body: [block("While the bait is toxic to rodents, we never use it."), block("A new heading", { style: "h4" })] };
  assert.deepEqual(hidePlaceholders(theirs), theirs);
});

test("a card whose only text is a placeholder goes, and a card that never had text stays", () => {
  const cards = [{ title: "A", text: ["[PLACEHOLDER: ask]"] }, { title: "B", text: [] }, { title: "C", text: ["Ready."] }];
  assert.deepEqual(hidePlaceholders(cards).map((c) => c.title), ["B", "C"]);
});
