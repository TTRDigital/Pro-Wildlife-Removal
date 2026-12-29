// TTR-5655 (#69's tests, kept on #54's renderer, TTR-4331): the fields TTR OS writes (h1, firstSentence, sections; the same contract
// as the Alpha, Ideal, Beverly, Diamond and Valencia sites) change a built-in page the same way, and no addition changes nothing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { applyAddition, hasAddition, type PageAdditionDoc } from "../lib/page-addition.ts";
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
const add = (d: Partial<PageAdditionDoc>): PageAdditionDoc => ({ _id: "t", path: "/services/bat-removal/tampa-fl/", ...d });
const text = (rich: unknown) => (rich as { children: { text: string }[] }[]).map((b) => b.children.map((c) => c.text).join("")).join("|");

test("no addition, or one that changes nothing: the page is exactly as it was", () => {
  const p = page();
  assert.equal(applyAddition(p, null), p);
  assert.equal(applyAddition(p, add({})), p);
  assert.equal(hasAddition(add({ firstSentence: { from: "a" } })), false, "a sentence change needs both from and to");
});

test("the H1 is replaced (the blue highlight with it, as it is part of the old heading); SEO fields are never touched", () => {
  const p = applyAddition(page(), add({ h1: "Bat Removal Tampa FL" }));
  assert.equal(p.hero.heading, "Bat Removal Tampa FL");
  assert.equal(p.hero.highlight, undefined);
  assert.deepEqual(p.seo, page().seo);
});

test("one opening sentence changed where it is found (the other span keeps its marks), a lead sentence in front", () => {
  const a = applyAddition(page(), add({ firstSentence: { from: "We remove bats safely.", to: "We remove bats safely in Tampa." } }));
  assert.equal(text(a.hero.text), "We remove bats safely in Tampa.");
  const c = applyAddition(page(), add({ firstSentence: { from: "not on the page", to: "x" } }));
  assert.equal(text(c.hero.text), "We remove bats safely.", "not found: nothing changes");
  const d = applyAddition(page(), add({ leadSentence: "Pro Wildlife Removal handles bats in Tampa." }));
  assert.equal(text(d.hero.text), "Pro Wildlife Removal handles bats in Tampa. We remove bats safely.");
  // No words under the H1: the opening words are the first section's text.
  const bare = { ...page(), hero: { heading: "Bat Removal in Tampa" } } as unknown as PageContent;
  const b = applyAddition(bare, add({ firstSentence: { from: "one-way doors", to: "one-way exclusion doors" } }));
  const first = b.sections[0] as unknown as { text: { children: { text: string; marks: string[] }[] }[] };
  assert.equal(text(first.text), "Bats leave through one-way exclusion doors. Then we seal.");
  assert.deepEqual(first.text[0].children.at(-1)!.marks, ["strong"]);
});

test("added sections go before the closing questions and call band, as the site's own prose sections", () => {
  const p = applyAddition(page(), add({ sections: [{ _key: "k1", heading: "Bat season in Tampa", body: [block("b", span("Florida protects bats April 15 to August 15."))] as never, bullets: ["No exclusion in the pup season"] }] }));
  assert.deepEqual(p.sections.map((s) => s._type), ["answerSection", "proseSection", "proseSection", "faqSection", "ctaSection"]);
  const added = p.sections[2] as unknown as { heading: string; body: unknown };
  assert.equal(added.heading, "Bat season in Tampa");
  assert.equal(text(added.body), "Florida protects bats April 15 to August 15.|No exclusion in the pup season");
});
