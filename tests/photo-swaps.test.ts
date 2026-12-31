// Photo and word swaps (TTR-6226 for Pro Wildlife): only what the page shows changes; headings, buttons, questions and answers, reviews and SEO (and so the
// JSON-LD) keep the built-in copy; body words change inside Portable Text paragraph spans only; each swapped photo says which swap it is.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { applySwaps, applyPhotoSwaps, applyTextSwaps, swapsFromCms, photosOn, ttrAttr, NO_SWAPS } from "../lib/photo-swaps.ts";
import { fallbackPages } from "../lib/data/pages.ts";

const img = (src: string) => ({ src, alt: "Built-in", width: 800, height: 600 });
const SWAP = { src: "https://cdn.sanity.io/images/p/d/abc-1600x1200.webp", alt: "", width: 1600, height: 1200 };
const LINE = "We remove raccoons from attics across Pasco County.";
const block = (style: string, text: string) => ({ _type: "block", _key: style, style, markDefs: [], children: [{ _type: "span", _key: "s", text, marks: [] }] });
const page = {
  hero: { heading: "Raccoon removal", eyebrow: "Licensed", text: [block("normal", LINE)], image: img("/images/raccoon/attic.jpg"), ctas: [{ label: LINE, href: "/contact-us/" }] },
  sections: [
    { _type: "splitSection", heading: LINE, body: [block("h3", LINE), block("normal", `${LINE} Call us.`)], image: img("/images/raccoon/attic.jpg") },
    { _type: "faqSection", items: [{ question: LINE, answer: [block("normal", LINE)] }] },
    { _type: "reviewsSection", text: [block("normal", LINE)] },
  ],
  seo: { title: "Raccoons", description: LINE, image: img("/images/raccoon/attic.jpg") },
};

test("the photoSwaps document as the page reads it; anything unusable is left out", () => {
  const toImg = (v: Record<string, unknown>) => (v.src ? SWAP : null);
  const s = swapsFromCms({ swaps: [{ _key: "sw1", from: "/images/raccoon/attic.jpg", image: { src: "x" } }, { _key: "sw2", from: "/images/x.jpg", image: {} }, { from: "/y.jpg" }],
    textSwaps: [{ _key: "tx1", from: LINE, text: "  We  remove raccoons fast. " }, { _key: "tx2", from: "Too short", text: "x" }] }, toImg);
  assert.deepEqual(s.photos.map((p) => [p.key, p.from]), [["sw1", "/images/raccoon/attic.jpg"]]);
  assert.deepEqual(s.words.map((w) => [w.key, w.text]), [["tx1", "We remove raccoons fast."]]);
  assert.deepEqual(swapsFromCms(null, toImg), NO_SWAPS);
});

test("a swapped photo shows the new picture with its place for the editing bar; the share image (SEO) keeps the built-in one", () => {
  const out = applyPhotoSwaps(page, [{ key: "sw1", from: "/images/raccoon/attic.jpg", image: SWAP }]);
  assert.equal(out.hero.image.src, SWAP.src);
  assert.equal(out.sections[0].image!.src, SWAP.src);
  assert.equal(out.hero.image.alt, "Built-in", "the built-in alt text unless the swap has its own");
  assert.deepEqual(ttrAttr(out.hero.image), { "data-ttr-field": 'swaps[_key=="sw1"].image' });
  assert.deepEqual(ttrAttr(page.hero.image), {}, "nothing on a photo that isn't swapped");
  assert.equal(out.seo.image.src, "/images/raccoon/attic.jpg");
});

test("words change only in paragraph spans: never a heading block, a section heading, a button, a question, an answer, a review or SEO", () => {
  const out = applyTextSwaps(page, [{ key: "tx1", from: LINE, text: "We remove raccoons fast." }]);
  assert.equal(out.hero.text[0].children[0].text, "We remove raccoons fast.");
  assert.equal(out.sections[0].body![1].children[0].text, "We remove raccoons fast. Call us.");
  assert.equal(out.sections[0].body![0].children[0].text, LINE, "a rich text heading stays");
  assert.equal(out.sections[0].heading, LINE);
  assert.equal(out.hero.ctas[0].label, LINE);
  assert.deepEqual(out.sections[1], page.sections[1], "questions and answers feed the FAQPage schema");
  assert.deepEqual(out.sections[2], page.sections[2], "reviews stay");
  assert.equal(out.seo.description, LINE);
});

test("no swaps: every built-in page is exactly as built", () => {
  for (const p of Object.values(fallbackPages)) {
    assert.deepEqual(applySwaps(p, NO_SWAPS), p);
    assert.deepEqual(applySwaps(p, { photos: [{ key: "z", from: "/images/none.jpg", image: SWAP }], words: [{ key: "t", from: "words that are on no page at all", text: "x y z" }] }), p);
  }
});

test("the seed plan lists the built-in photos each page's content shows, and is up to date", () => {
  assert.deepEqual(photosOn(page), ["/images/raccoon/attic.jpg"]);
  const plan = JSON.parse(readFileSync("content/photo-swaps-plan.json", "utf8")) as Record<string, { from: string; file: string }[]>;
  assert.ok(plan["/"]?.length, "the home page is in the plan");
  assert.deepEqual(plan["/"].map((p) => p.from), photosOn((fallbackPages as Record<string, unknown>).home));
  for (const list of Object.values(plan)) for (const p of list) assert.ok(p.from.startsWith("/images/") && p.from === p.file);
});
