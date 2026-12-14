// TTR-4330: the seed's drafts-only mode creates drafts.<id> only, and never publishes or replaces anything.
import { test } from "node:test";
import assert from "node:assert/strict";
import type { SanityClient } from "@sanity/client";
import { assertDraftsOnly, planSeed } from "../lib/seed/plan.ts";
import { buildSeedDocs, type SeedDoc } from "../lib/seed/build.ts";
import { runSeed } from "../lib/seed/write.ts";

const docs: SeedDoc[] = [
  { _id: "page-a", _type: "page", faqs: [{ _type: "reference", _ref: "faq-new", _key: "k1" }, { _type: "reference", _ref: "faq-old", _key: "k2" }] },
  { _id: "page-b", _type: "page" },
  { _id: "page-c", _type: "page" },
  { _id: "faq-new", _type: "faq", question: "Q?", photo: { _type: "altImage", asset: { _type: "reference", _ref: "image-dry-1" } } },
  { _id: "faq-old", _type: "faq" },
];
// page-b has only a draft, page-c has both, faq-old is published; page-a and faq-new exist in no form.
const found = ["drafts.page-b", "page-c", "drafts.page-c", "faq-old"];

test("drafts-only: a document whose draft exists is skipped, and so is a published one", () => {
  const plan = planSeed(docs, found, "drafts-only");
  assert.deepEqual(plan.skipped, [
    { id: "page-b", reason: "draft" },
    { id: "page-c", reason: "published" },
    { id: "faq-old", reason: "published" },
  ]);
  assert.deepEqual(plan.create.map((d) => d._id), ["drafts.page-a", "drafts.faq-new"]);
});

test("drafts-only: references to unpublished documents are weak until publish; photos and published ones stay as they are", () => {
  const [page, faq] = planSeed(docs, found, "drafts-only").create;
  assert.deepEqual(page.faqs, [
    { _type: "reference", _ref: "faq-new", _key: "k1", _weak: true, _strengthenOnPublish: { type: "faq" } },
    { _type: "reference", _ref: "faq-old", _key: "k2" },
  ]);
  assert.deepEqual(faq.photo, docs[3].photo);
  // add-missing keeps the documents exactly as built.
  assert.deepEqual(planSeed(docs, found, "add-missing").create, [docs[0], docs[3]]);
});

test("the drafts-only guard refuses anything that would publish or replace", () => {
  assert.throws(() => assertDraftsOnly([{ createIfNotExists: { _id: "page-a", _type: "page" } }]));
  assert.throws(() => assertDraftsOnly([{ createOrReplace: { _id: "drafts.page-a", _type: "page" } }]));
  assert.throws(() => assertDraftsOnly([{ createIfNotExists: { _id: "drafts.page-a" }, publish: true }]));
  assert.doesNotThrow(() => assertDraftsOnly([{ createIfNotExists: { _id: "drafts.page-a", _type: "page" } }]));
});

/** A stand-in Sanity client: `found` documents exist; it records every write. */
function fakeClient(found: string[]) {
  const writes: { op: string; doc?: SeedDoc }[] = [];
  const client = {
    fetch: async () => found,
    assets: { upload: async (_t: string, _d: unknown, o: { filename: string }) => (writes.push({ op: "upload" }), { _id: `image-${o.filename}` }) },
    transaction() {
      const tx = {
        createIfNotExists: (doc: SeedDoc) => (writes.push({ op: "createIfNotExists", doc }), tx),
        commit: async () => (writes.push({ op: "commit" }), {}),
      };
      return tx;
    },
  };
  return { client: client as unknown as SanityClient, writes };
}

test("runSeed in drafts-only: nothing is published, a drafted document is skipped, the dry run lists the exact ids", async () => {
  const { docs: all } = await buildSeedDocs();
  const faq = all.find((d) => d._type === "faq")!;
  const page = all.find((d) => d._type !== "faq")!;
  // Everything exists except one FAQ (missing) and one page (only an unpublished draft).
  const exists = all.filter((d) => d !== faq && d !== page).map((d) => d._id).concat(`drafts.${page._id}`);

  const dry = await runSeed({ client: fakeClient(exists).client, apply: false, draftsOnly: true });
  assert.deepEqual(dry.createIds, [`drafts.${faq._id}`]);
  assert.deepEqual(dry.skippedDrafts, [page._id]);

  const { client, writes } = fakeClient(exists);
  const done = await runSeed({ client, apply: true, draftsOnly: true, loadPhoto: async (src) => ({ data: Buffer.from(""), filename: src.split("/").pop()! }) });
  const creates = writes.filter((w) => w.op === "createIfNotExists").map((w) => w.doc!._id);
  assert.deepEqual(creates, [`drafts.${faq._id}`]);
  assert.ok(writes.every((w) => ["createIfNotExists", "commit", "upload"].includes(w.op)), "no other kind of write");
  assert.equal(done.created, 1);

  // add-missing for comparison: the same document, published.
  const am = await runSeed({ client: fakeClient(exists).client, apply: false });
  assert.deepEqual(am.createIds, [faq._id]);
});
