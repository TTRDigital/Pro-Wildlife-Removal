// TTR-4331: page additions render inside the site's own templates, and change nothing until one is published.
import { test } from "node:test";
import assert from "node:assert/strict";
import { applyAddition, applyAdditionToPost, closingStart, hasAddition, mapSections, replaceAcrossSpans, type PageAdditionDoc } from "../lib/page-addition.ts";
import { emptyAddition, fixtureAddition } from "../lib/page-addition-fixture.ts";
import { fallbackPages } from "../lib/data/pages.ts";
import { fallbackServices } from "../lib/data/services.ts";
import { fallbackLocations } from "../lib/data/locations.ts";
import { fallbackPosts } from "../lib/data/posts.ts";
import type { PageContent, Post, Rich } from "../lib/types.ts";

const all: [string, PageContent][] = [
  ...Object.entries(fallbackPages as Record<string, PageContent>),
  ...fallbackServices.map((s) => [`/services/${s.slug}/`, s] as [string, PageContent]),
  ...fallbackLocations.map((l) => [`/${l.path}/`, l] as [string, PageContent]),
];
const plain = (r: Rich | undefined) => JSON.stringify(r ?? []).match(/"text":"((?:[^"\\]|\\.)*)"/g)?.map((m) => JSON.parse(m.slice(7))).join("") ?? "";
const raccoon = fallbackServices.find((s) => s.slug === "raccoon-removal")!;

test("no addition, or one with nothing approved in it, changes nothing on any page or post", () => {
  assert.equal(hasAddition(emptyAddition), false);
  assert.equal(hasAddition(null), false);
  for (const [key, page] of all) {
    assert.equal(applyAddition(page, null), page, key);
    assert.equal(applyAddition(page, emptyAddition), page, key);
  }
  for (const post of fallbackPosts) assert.equal(applyAdditionToPost(post, emptyAddition), post, post.slug);
});

test("the test addition on the raccoon page: H1, one sentence, sections before the closing ones", () => {
  const page = applyAddition(raccoon, fixtureAddition);
  assert.equal(page.hero.heading, "Raccoon Removal in Tampa Bay and Central Florida");
  assert.equal(page.hero.highlight, undefined);
  assert.match(plain(page.hero.text), /We remove the raccoons humanely, babies included/);
  assert.doesNotMatch(plain(page.hero.text), /We get the raccoons out/);
  const added = page.sections.filter((s) => s._key.startsWith("add-"));
  assert.deepEqual(added.map((s) => s._type), ["proseSection", "cardsSection"]);
  const at = page.sections.indexOf(added[0]);
  assert.equal(at, closingStart(raccoon.sections), "before the closing questions and call to action");
  assert.deepEqual(page.sections.slice(at + added.length).map((s) => s._type), raccoon.sections.slice(at).map((s) => s._type));
  assert.deepEqual(page.sections.filter((s) => !s._key.startsWith("add-")), raccoon.sections, "the page's own sections unchanged");
  assert.ok(added.every((s) => "tone" in s && (s.tone === "white" || s.tone === "tint")));
});

test("first sentence: across bold and link spans; a stale one changes nothing", () => {
  const kids = [
    { _type: "span", _key: "a", text: "We remove ", marks: [] },
    { _type: "span", _key: "b", text: "raccoons", marks: ["strong"] },
    { _type: "span", _key: "c", text: " in Tampa.", marks: ["l1"] },
  ];
  assert.deepEqual(replaceAcrossSpans(kids, "remove raccoons in", "trap raccoons in")!.map((k) => [k.text, k.marks]), [["We ", []], ["trap raccoons in", []], [" Tampa.", ["l1"]]]);
  assert.deepEqual(replaceAcrossSpans(kids, "raccoons", "opossums")!.map((k) => k.text), ["We remove ", "opossums", " in Tampa."]);
  for (const [key, page] of all) {
    const stale = applyAddition(page, { _id: "a", firstSentence: { from: "words that are on no page at all", to: "X" } });
    assert.deepEqual(stale.hero, { ...page.hero }, key);
    assert.deepEqual(stale.sections, page.sections, key);
  }
});

test("lead sentence: in front of the opening words, under the H1 or in the first section with words", () => {
  for (const [key, page] of all) {
    const out = applyAddition(page, { _id: "a", leadSentence: "A new first sentence." });
    const where = [out.hero.text, ...out.sections.flatMap((s) => ["intro", "text", "body"].map((f) => (s as unknown as Record<string, Rich>)[f]))];
    // The blog list and the HTML sitemap have no opening words: nothing changes there.
    const none = key === "blog" || key === "sitemap";
    assert.equal(where.filter((r) => plain(r).includes("A new first sentence. ")).length, none ? 0 : 1, key);
    if (none) assert.deepEqual(out.sections, page.sections, key);
  }
});

test("sections: text, bullets, photo and cards in the site's own section types", () => {
  const s = mapSections([
    { heading: "" },
    { _key: "a", heading: "With a photo", bullets: ["One"], image: { src: "https://cdn.sanity.io/x.jpg", alt: "A raccoon" } },
    { _key: "b", heading: "Only cards", cards: [{ title: "Card", href: "javascript:alert(1)" }] },
  ]);
  assert.deepEqual(s.map((x) => x._type), ["splitSection", "cardsSection"]);
  assert.equal((s[1] as { cards: { href?: string }[] }).cards[0].href, undefined, "only site or https links");
});

test("blog post: title is the H1, sections join the text before a closing call", () => {
  const post: Post = {
    slug: "x",
    title: "Old",
    seo: { title: "t", description: "d" },
    body: [
      { _type: "block", _key: "by", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s", text: "By Pro Wildlife", marks: ["em"] }] },
      { _type: "block", _key: "p", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s", text: "Opening.", marks: [] }] },
      { _type: "block", _key: "h", style: "h2", markDefs: [], children: [{ _type: "span", _key: "s", text: "Need help?", marks: [] }] },
      { _type: "block", _key: "c", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s", text: "Call us for a free inspection.", marks: [] }] },
    ] as unknown as Rich,
  };
  const out = applyAdditionToPost(post, { _id: "a", h1: "New", leadSentence: "Lead.", sections: [{ heading: "Added", bullets: ["x"] }] } as PageAdditionDoc);
  assert.equal(out.title, "New");
  const texts = (out.body as unknown as { children?: { text: string }[] }[]).map((b) => (b.children ?? []).map((c) => c.text).join(""));
  assert.deepEqual(texts, ["By Pro Wildlife", "Lead. Opening.", "Added", "x", "Need help?", "Call us for a free inspection."]);
});
