// Pages that tell a reader to seal openings also name the ones that must stay open, in the built-in text and in the text that Sanity started with.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KEEP_OPEN, KEEP_OPEN_AFTER, withKeepOpenNote } from "../lib/keep-open.ts";
import { p } from "../lib/data/content/pt.ts";
import { fallbackPosts } from "../lib/data/posts.ts";
import { fallbackServices } from "../lib/data/services.ts";

type Page = { slug: string };
type Seeded = { _id: string; _type: string; slug?: { current: string } };
const slugs = Object.keys(KEEP_OPEN_AFTER);
const builtIn: Page[] = [...fallbackPosts, ...fallbackServices];
const docs: Seeded[] = ["01", "02"].flatMap((n) => JSON.parse(readFileSync(new URL(`../seed-export/docs-${n}.json`, import.meta.url), "utf8")));
/** As lib/content.ts reads them: the slug as text, and each question that a page points to in its place. */
const seeded: Page[] = docs
  .filter((d) => d._type === "post" || d._type === "service")
  .map((d) => JSON.parse(JSON.stringify({ ...d, slug: d.slug?.current }), (_, v) => (v?._ref ? (docs.find((x) => x._id === v._ref && x._type === "faq") ?? v) : v)));

/** The text of every paragraph on a page, one with links or bold in it as one. */
function paragraphs(v: unknown): string[] {
  if (!v || typeof v !== "object") return [];
  const { _type, children } = v as { _type?: string; children?: { text: string }[] };
  return _type === "block" && children ? [children.map((c) => c.text).join("")] : Object.values(v).flatMap(paragraphs);
}

for (const [name, pages] of Object.entries({ "built-in": builtIn, Sanity: seeded })) {
  test(`${name}: each listed page names the vents to keep open once, right after the advice to seal`, () => {
    for (const slug of slugs) {
      const page = pages.find((x) => x.slug === slug);
      assert.ok(page, slug);
      const out = withKeepOpenNote(page);
      const noted = paragraphs(out).filter((t) => t.includes(KEEP_OPEN));
      assert.equal(noted.length, 1, slug);
      assert.ok(noted[0].includes(KEEP_OPEN_AFTER[slug]) && noted[0].endsWith(` ${KEEP_OPEN}`), slug);
      assert.equal(withKeepOpenNote(out), out, `${slug}: a second pass adds nothing`);
    }
  });

  test(`${name}: every other page stays as it is`, () => {
    for (const page of pages) if (!slugs.includes(page.slug)) assert.equal(withKeepOpenNote(page), page);
  });
}

test("the note joins the paragraph, and the rest of the page is untouched", () => {
  const page = { slug: slugs[0], body: [...p("Before."), ...p("For larger gaps, apply **heavy-duty wire mesh** or hardware cloth."), ...p("After.")] };
  const out = withKeepOpenNote(page);
  assert.equal(out.body.length, 3);
  assert.equal(out.body[0], page.body[0]);
  assert.equal(out.body[2], page.body[2]);
  const text = (out.body[1] as { children: { text: string }[] }).children.map((c) => c.text).join("");
  assert.equal(text, `For larger gaps, apply heavy-duty wire mesh or hardware cloth. ${KEEP_OPEN}`);
});

test("an editor's own warning about the dryer vent is enough", () => {
  const page = { slug: slugs[0], body: p("Use heavy-duty wire mesh, but leave the dryer vent open.") };
  assert.equal(withKeepOpenNote(page), page);
});
