// TTR-3659: a page's own JSON-LD is used in place of the site's when it is one object, a list, or the @graph object TTR OS writes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCustomSchema } from "../lib/custom-schema.ts";

// The engine's shape (lib/connectors/sanity.ts in ttr-portal): one @context and an @graph of typed nodes.
const ENGINE = JSON.stringify({ "@context": "https://schema.org", "@graph": [
  { "@type": "WebPage", name: "Rodent Removal Cost", datePublished: "2026-12-01T15:00:00.000Z" },
  { "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Q?", acceptedAnswer: { "@type": "Answer", text: "A." } }] },
] });

test("the engine's @graph object is accepted as it is", () => {
  const v = parseCustomSchema(ENGINE) as Record<string, unknown>;
  assert.ok(v);
  assert.equal((v["@graph"] as unknown[]).length, 2);
  assert.equal(v["@context"], "https://schema.org");
});

test("one object and a list are accepted as before", () => {
  assert.deepEqual(parseCustomSchema('{"@type":"WebPage","name":"A"}'), { "@type": "WebPage", name: "A" });
  assert.deepEqual(parseCustomSchema('[{"@type":"WebPage"},{"@type":"FAQPage"}]'), [{ "@type": "WebPage" }, { "@type": "FAQPage" }]);
});

test("anything else still falls back to the site's own data", () => {
  for (const bad of ["", "   ", "not json", "{}", "[]", '{"name":"no type"}', '[{"@type":"WebPage"},{"name":"x"}]',
    '{"@graph":[]}', '{"@graph":[{"name":"untyped"}]}', '{"@graph":"nope"}']) {
    assert.equal(parseCustomSchema(bad), null, bad);
  }
  assert.equal(parseCustomSchema(undefined), null);
});
