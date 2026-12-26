// Notes that writers left in the text never reach a page, whether the text comes from the code or from the editor.
import { test } from "node:test";
import assert from "node:assert/strict";
import { hidePlaceholders } from "../lib/placeholders.ts";
import { BUTTONS, CARD_LINKS, PARAGRAPHS, REMOVED, REWORDED, REWRITTEN } from "../lib/writer-notes.ts";
import { BONNETED_BAT } from "../lib/data/content/notes.ts";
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

const site = hidePlaceholders({ fallbackPages, fallbackServices, fallbackLocations, fallbackServicePlaces, fallbackPosts });
/** Every paragraph, wherever it stands. */
function blocks(v: unknown): Block[] {
  if (!v || typeof v !== "object") return [];
  return (v as Block)._type === "block" ? [v as Block] : Object.values(v).flatMap(blocks);
}

const NOTE = /\bSEO\b|keyword|the phrase|site search|’s sitemap|the sitemap|internal (links?|resources?)|meta (title|description)|word count|search relevance|\bsearchers|pillar resource|Reddit search|\[PLACEHOLDER/i;

test("no page or article shows a writer's note", () => {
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

test("every paragraph that says when bats can be excluded names the bat that never can", () => {
  const dated = blocks(site).map(text).filter((t) => /Aug(ust|\.)? 15 (to|and|through) April 15/.test(t));
  assert.ok(dated.length >= 40, String(dated.length));
  assert.deepEqual(dated.filter((t) => t.split(/bonneted/i).length !== 2), []);
  const pages = [...site.fallbackServicePlaces.filter((x) => x.service === "bat-removal"), ...site.fallbackServices.filter((x) => x.slug === "bat-removal")];
  assert.ok(pages.length >= 11, String(pages.length));
  for (const page of pages) assert.ok(texts(page.sections.find((x) => x._key === "answer" || x._type === "answerSection")).join(" ").includes(BONNETED_BAT), page.hero.heading);
});

test("the bonneted bat comes right after the sentence with the dates, once, and only if an editor hasn't named it", () => {
  const span = (t: string, marks: string[] = []) => ({ text: t, marks });
  const across = block("", { children: [span("Legal from August 15 to April 15 ("), span("FWC", ["l0"]), span("). Call us.")], markDefs: [{ _key: "l0", href: "https://myfwc.com/" }] });
  const [out] = hidePlaceholders([across]);
  assert.equal(text(out), `Legal from August 15 to April 15 (FWC). ${BONNETED_BAT} Call us.`);
  assert.deepEqual(out.children[1], across.children[1]);
  assert.deepEqual(hidePlaceholders([out]), [out]);
  const theirs = [block("Exclude from August 15 to April 15, but never a bonneted bat."), block("August 15 to April 15", { style: "h3" })];
  assert.deepEqual(hidePlaceholders(theirs), theirs);
});

test("a table cell is corrected like any other text", () => {
  const table = { _type: "table", rows: [{ cells: ["Regulatory limits", "Generally permitted year round, but timing related to repairs"] }] };
  assert.match(hidePlaceholders(table).rows[0].cells[1], /not for bats from April 16 to August 14/);
  assert.ok(!texts(site).some((t) => t.includes("Generally permitted year round")));
});

test("a button line without a link gets the link the other buttons have, and an editor's own link stays", () => {
  for (const line of BUTTONS) assert.deepEqual(hidePlaceholders([block(line)])[0].markDefs?.map((m) => m.href), ["/contact-us/"], line);
  const linked = block("", { children: [{ text: "Schedule an Inspection", marks: ["l0"] }], markDefs: [{ _key: "l0", href: "/elsewhere/" }] });
  assert.deepEqual(hidePlaceholders([linked]), [linked]);
  assert.deepEqual(blocks(site).filter((b) => BUTTONS.has(text(b)) && !b.markDefs?.length), []);
});

test("a card leads to the animal in its title, and an editor's own link stays", () => {
  for (const [title, [wrong, right]] of Object.entries(CARD_LINKS)) {
    assert.equal(hidePlaceholders({ title, href: wrong }).href, right);
    assert.equal(hidePlaceholders({ title, href: "/blog/" }).href, "/blog/");
  }
});

test("no line here adds or takes out the word \"humane\", so a change to that wording fits before or after this one", () => {
  const lines = [...REWORDED.flat(), ...Object.entries(REWRITTEN).flat(), ...REMOVED, ...PARAGRAPHS, ...BUTTONS, BONNETED_BAT];
  assert.deepEqual(lines.filter((line) => /humane/i.test(line)), []);
});

test("each line is replaced in the middle of a text, and the new text holds no old line", () => {
  for (const [old, now] of REWORDED) {
    const [out] = hidePlaceholders([block(`Before.${old} After.`)]);
    assert.ok(!text(out).includes(old), old);
    if (now) assert.ok(text(out).replace(` ${BONNETED_BAT}`, "").includes(now), old);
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
