// The contact page's answer about speed says calls are taken 24 hours a day (Kia, Oct 26, 2026), whatever old wording the CMS holds.
import { test } from "node:test";
import assert from "node:assert/strict";
import { contactHours } from "../lib/contact-hours.ts";
import { pageExtras } from "../lib/data/content/page-extras.ts";
import { richText } from "../lib/text.ts";
import type { PageContent } from "../lib/types.ts";

const NEW = "Same-day appointments are often available across our service area. We take calls 24 hours a day at (844) 264-6254.";
const SPEED = "How soon can someone come out?";

const span = (text: string, marks: string[] = []) => ({ _type: "span", _key: "s", marks, text });
/** The answer as Sanity stores it: the link is its own span (seed-export/docs-01.json). */
const stored = (end: string) => [
  { _type: "block", _key: "b", style: "normal", markDefs: [{ _type: "link", _key: "k49", href: "/service-areas/" }], children: [span("Same-day appointments are often available across our "), span("service area", ["k49"]), span(end)] },
];
const page = (question: string, answer: unknown) =>
  ({ sections: [{ _type: "proseSection", _key: "p", body: [] }, { _type: "faqSection", _key: "faq", items: [{ question, answer }] }] }) as unknown as Pick<PageContent, "sections">;
const answerOf = (p: Pick<PageContent, "sections">) => {
  const faq = p.sections.find((s) => s._type === "faqSection");
  return faq?._type === "faqSection" ? faq.items![0].answer : [];
};

test("the stored answer gains the 24 hours and keeps its link", () => {
  const out = answerOf(contactHours(page(SPEED, stored(". Call (844) 264-6254."))));
  assert.equal(richText(out), NEW);
  assert.deepEqual(out, stored(". We take calls 24 hours a day at (844) 264-6254."));
});

test("an editor's own wording, the new wording and other questions stay as they are", () => {
  for (const p of [page(SPEED, stored(". Call us at (844) 264-6254.")), page(SPEED, stored(". We take calls 24 hours a day at (844) 264-6254.")), page("Another question?", stored(". Call (844) 264-6254."))]) {
    assert.deepEqual(contactHours(p), p);
  }
});

test("the built-in answer says the same", () => {
  const faq = pageExtras.contact.sections.flatMap((s) => (s._type === "faqSection" ? (s.items ?? []) : []));
  assert.equal(richText(faq.find((f) => f.question === SPEED)?.answer), NEW);
});
