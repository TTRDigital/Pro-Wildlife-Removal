import { test } from "node:test";
import assert from "node:assert/strict";
import { isTtrPost, photosFor, sections, splitFaq, AUTHOR } from "../lib/ttr-post.ts";
import type { Rich } from "../lib/types.ts";

const b = (style: string, text: string) => ({ _type: "block", _key: text.slice(0, 8), style, markDefs: [], children: [{ _type: "span", _key: "s", text, marks: [] }] });

test("only posts TTR OS writes get the new design (TTR-3659)", () => {
  assert.equal(isTtrPost({ id: "ttr-seo-2b72bbfc-8579-416d-a9cf-a34af16e7e31" }), true);
  assert.equal(isTtrPost({ id: "drafts.ttr-seo-2022b3e3" }), true);
  assert.equal(isTtrPost({ id: "post-bats-in-barrel-tile-roof-florida" }), false);
  assert.equal(isTtrPost({}), false);
});

test("the text FAQ becomes accordion items; a 'Questions to ask' list section stays in the text", () => {
  const body = [b("normal", "Intro."), b("h2", "Questions to ask before you book"), b("normal", "Ask:"), b("h2", "Frequently asked questions"), b("h3", "Q one?"), b("normal", "A one."), b("h3", "Q two?"), b("normal", "A two.")] as unknown as Rich;
  const r = splitFaq(body);
  assert.deepEqual(r.faq.map((f) => f.question), ["Q one?", "Q two?"]);
  assert.equal(r.body.length, 3);
  assert.equal(splitFaq([b("h2", "Frequently asked questions"), b("normal", "No questions here.")] as unknown as Rich).faq.length, 0);
  // Every block is kept: in the text or in the FAQ.
  assert.equal(r.body.length + 1 + r.faq.reduce((n, f) => n + 1 + f.answer.length, 0), body.length);
});

test("sections are cut at the H2s and keep every block", () => {
  const body = [b("normal", "a"), b("h2", "One"), b("normal", "b"), b("h2", "Two"), b("normal", "c")] as unknown as Rich;
  const s = sections(body);
  assert.deepEqual(s.map((x) => x.title), ["", "One", "Two"]);
  assert.equal(s.reduce((n, x) => n + x.blocks.length, 0), body.length);
});

test("photos are the client's own, on the post's animal, and never birds or ducks", () => {
  const p = photosFor("How Much Does Armadillo Removal Cost?", 4);
  assert.equal(p.length, 4);
  assert.ok(p.slice(0, 3).every((x) => x.src.includes("/armadillos/")), p.map((x) => x.src).join());
  for (const t of ["rat poop", "bats in a tile roof", "squirrel droppings", "anything"]) assert.ok(photosFor(t, 8).every((x) => !x.src.includes("birds-and-ducks")), t);
  assert.match(AUTHOR.photo.src, /josh-holmberg/);
});
