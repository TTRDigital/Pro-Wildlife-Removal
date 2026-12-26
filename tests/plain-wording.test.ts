// "Humane" stays out of the site's text, in the built-in content and in the copy Sanity holds.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PLAIN_FAQ, PLAIN_WORDING, plainFaq, plainWording, saysHumane } from "../lib/plain-wording.ts";
import { fallbackLocations } from "../lib/data/locations.ts";
import { fallbackPages } from "../lib/data/pages.ts";
import { fallbackPosts } from "../lib/data/posts.ts";
import { fallbackServicePlaces } from "../lib/data/service-places.ts";
import { fallbackServices } from "../lib/data/services.ts";
import { fallbackSettings } from "../lib/data/site.ts";

const strings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];

test("the built-in content is already plain", () => {
  const all = strings([fallbackSettings, fallbackPages, fallbackServices, fallbackLocations, fallbackPosts, fallbackServicePlaces]);
  assert.deepEqual(all.filter(saysHumane), []);
  assert.deepEqual(all.filter((s) => plainWording(s) !== s), []);
});

test("every old phrase becomes its plain one, wherever it stands in the text", () => {
  for (const [old, plain] of PLAIN_WORDING) {
    assert.ok(!saysHumane(plain), plain);
    assert.equal(plainWording(`Before. ${old} After.`), `Before. ${plain} After.`);
  }
  assert.equal(
    plainWording("We humanely remove animals from your attic, walls, roof or yard, seal the openings they used to get in, and show you what our inspection found."),
    "We remove animals from your attic, walls, roof or yard, seal the openings they used to get in, and show you what our inspection found.",
  );
});

test("Florida's rule, sources, names and an editor's own words stay as they are", () => {
  for (const s of [
    "Otherwise it must be humanely put down.",
    "Release or humane euthanasia within 24 hours of capture or inspection.",
    "UF/IFAS calls glue traps inhumane.",
    "UF/IFAS Extension in Pinellas says glue boards aren't humane because they prolong death.",
    "The city's FAQ lists the Humane Society of North Pinellas.",
  ]) {
    assert.equal(plainWording(s), s);
    assert.equal(saysHumane(s), false, s);
  }
  assert.equal(plainWording("Our humane promise, in an editor's words."), "Our humane promise, in an editor's words.");
});

test("the home question and its answer change together or not at all", () => {
  const { question, answer } = PLAIN_FAQ;
  const item = (q: string, ...paragraphs: string[]) => ({ question: q, answer: paragraphs.map((text) => ({ _type: "block", children: [{ _type: "span", text }] })) });
  assert.deepEqual(plainFaq(item(question.old, answer.old)), item(question.plain, answer.plain));
  assert.deepEqual(plainFaq(item(question.old, answer.old, "Call us.")), item(question.plain, answer.plain, "Call us."));
  for (const edited of [item(question.old, "Yes. An editor's own answer."), item("An editor's own question?", answer.old), { question: question.old }]) {
    assert.deepEqual(plainFaq(edited), edited);
  }
  assert.ok(!saysHumane(answer.plain) && !saysHumane(question.plain));
  const home = fallbackPages.home.sections.flatMap((s) => ("items" in s ? (s.items as object[]) : [])).find((i) => "question" in i && i.question === question.plain);
  assert.ok(JSON.stringify(home).includes(JSON.stringify(answer.plain)), "the built-in home page has the same pair");
});
