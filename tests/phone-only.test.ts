// Phone only (Dec 15, 2026, TTR-4417): the CMS's old "message us" and email wording never reaches the site.
import { test } from "node:test";
import assert from "node:assert/strict";
import { MESSAGE_ANSWER, scrubRemovedContacts } from "../lib/phone-only.ts";

const span = (text: string, marks: string[] = []) => ({ _type: "span", _key: text.slice(0, 4), marks, text });
const block = (...children: ReturnType<typeof span>[]) => ({ _type: "block", _key: "b", style: "normal", markDefs: [], children });
const text = (b: unknown) => (b as { children: { text: string }[] }).children.map((c) => c.text).join("");

test("the 'send a message' FAQ says calls only, whichever old answer the CMS holds", () => {
  for (const old of [
    "Yes. Email holmberg.josh@yahoo.com with your town and what you've noticed, or call (844) 264-6254. For how a visit goes, see ",
    "Yes. Email customerservice@prowildliferemoval.net with your town and what you\u2019ve noticed, or call (844) 264-6254. For how a visit goes, see ",
    "Yes. Calling is the fastest way: (844) 264-6254, any time, day or night. Tell us your town and what you\u2019ve noticed. For how a visit goes, see ",
  ]) {
    assert.equal(scrubRemovedContacts(old), `${MESSAGE_ANSWER} For how a visit goes, see `, old);
  }
});

test("the contact page description no longer offers email", () => {
  assert.equal(
    scrubRemovedContacts("Contact Pro Wildlife Removal for wildlife control services across Central Florida. Call (844) 264-6254 or email us for safe, professional animal removal."),
    "Contact Pro Wildlife Removal for wildlife control services across Central Florida. Call (844) 264-6254 for safe, professional animal removal.",
  );
});

test("the About FAQ no longer points to an email on the contact page", () => {
  const b = block(span("Call (844) 264-6254, or see the "), span("contact page", ["k36"]), span(" for our email. Same-day appointments are often available."));
  const out = scrubRemovedContacts({ answer: [b] }) as { answer: unknown[] };
  assert.equal(text(out.answer[0]), "Call (844) 264-6254. Same-day appointments are often available.");
});

test("any other mention of the old addresses is removed; other copy is untouched", () => {
  assert.deepEqual(scrubRemovedContacts({ email: "customerservice@prowildliferemoval.net" }), { email: "" });
  const keep = { heading: "Contact us", items: ["Call (844) 264-6254, any time.", "Winter Haven: code@mywinterhaven.com."], n: 3 };
  assert.deepEqual(scrubRemovedContacts(keep), keep);
  const linked = block(span("See the "), span("contact page", ["k1"]), span(" for directions."));
  assert.deepEqual(scrubRemovedContacts(linked), linked);
});
