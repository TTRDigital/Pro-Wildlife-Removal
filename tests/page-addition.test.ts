// TTR-5655: TTR OS carries its approved page fixes on the built-in pages through a page addition (Alpha's contract).
import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanAddition, normPath, withAddition } from "../lib/page-addition.ts";
import type { PageContent } from "../lib/types.ts";

const span = (text: string, marks: string[] = []) => ({ _type: "span", _key: `s${text.length}`, text, marks });
const block = (key: string, ...children: ReturnType<typeof span>[]) => ({ _type: "block", _key: key, style: "normal", markDefs: [], children });
const page = (): PageContent => ({
  hero: { heading: "Bat Removal in Tampa", highlight: "Tampa", text: [block("h1", span("We remove bats safely."))] as never },
  sections: [
    { _type: "answerSection", _key: "a", heading: "How it works", text: [block("a1", span("Bats leave through one-way doors. "), span("Then we seal.", ["strong"]))] as never },
    { _type: "proseSection", _key: "p", heading: "Signs", body: [block("p1", span("Droppings by the eaves."))] as never },
    { _type: "faqSection", _key: "f", items: [] },
    { _type: "ctaSection", _key: "c" },
  ],
  seo: { title: "Bat Removal Tampa", description: "Bat removal in Tampa." },
} as unknown as PageContent);
const text = (rich: unknown) => (rich as { children: { text: string }[] }[]).map((b) => b.children.map((c) => c.text).join("")).join("|");

test("addresses are matched with or without slashes", () => {
  assert.equal(normPath("services/bat-removal/tampa-fl"), "/services/bat-removal/tampa-fl/");
  assert.equal(normPath("/"), "/");
  assert.equal(normPath(""), "");
});

test("no addition, or one that changes nothing: the page is exactly as it was", () => {
  const p = page();
  assert.equal(withAddition(p, null), p);
  assert.equal(cleanAddition({ path: "/x/" }), null);
  assert.equal(cleanAddition({ path: "/x/", firstSentence: { from: "a" } }), null, "a sentence change needs both from and to");
});

test("the H1 is replaced; the blue words stay only when the new heading has them; SEO fields are never touched", () => {
  const p = withAddition(page(), cleanAddition({ path: "/services/bat-removal/tampa-fl/", h1: "Bat Removal Tampa FL" }));
  assert.equal(p.hero.heading, "Bat Removal Tampa FL");
  assert.equal(p.hero.highlight, "Tampa");
  assert.equal(withAddition(page(), cleanAddition({ path: "/x/", h1: "Safe Bat Exclusion" })).hero.highlight, undefined);
  assert.deepEqual(p.seo, page().seo);
});

test("one opening sentence changed where it is found (marks kept), a lead sentence in front", () => {
  const a = withAddition(page(), cleanAddition({ path: "/x/", firstSentence: { from: "We remove bats safely.", to: "We remove bats safely in Tampa." } }));
  assert.equal(text(a.hero.text), "We remove bats safely in Tampa.");
  const b = withAddition(page(), cleanAddition({ path: "/x/", firstSentence: { from: "one-way doors", to: "one-way exclusion doors" } }));
  assert.equal(text((b.sections[0] as { text: unknown }).text), "Bats leave through one-way exclusion doors. Then we seal.");
  assert.deepEqual(((b.sections[0] as { text: { children: { marks: string[] }[] }[] }).text[0].children[1].marks), ["strong"], "the other span keeps its marks");
  const c = withAddition(page(), cleanAddition({ path: "/x/", firstSentence: { from: "not on the page", to: "x" } }));
  assert.equal(text(c.hero.text), "We remove bats safely.", "not found: nothing changes");
  const d = withAddition(page(), cleanAddition({ path: "/x/", leadSentence: "Pro Wildlife Removal handles bats in Tampa." }));
  assert.equal(text(d.hero.text), "Pro Wildlife Removal handles bats in Tampa. We remove bats safely.");
});

test("added sections go before the closing questions and call band, as the site's own prose sections", () => {
  const p = withAddition(page(), cleanAddition({ path: "/x/", sections: [{ _key: "k1", heading: "Bat season in Tampa", body: [block("b", span("Florida protects bats April 15 to August 15."))], bullets: ["No exclusion in the pup season"] }] }));
  assert.deepEqual(p.sections.map((s) => s._type), ["answerSection", "proseSection", "proseSection", "faqSection", "ctaSection"]);
  const added = p.sections[2] as { heading: string; body: unknown };
  assert.equal(added.heading, "Bat season in Tampa");
  assert.equal(text(added.body), "Florida protects bats April 15 to August 15.|No exclusion in the pup season");
});
