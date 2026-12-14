/**
 * What a seed run creates (lib/seed/write.ts). Pure, so the tests can check it without Sanity.
 *
 * - add-missing: creates the published document where neither it nor a draft of it exists.
 * - drafts-only (TTR-4330, the only mode TTR OS starts): creates `drafts.<id>` where neither the published document
 *   nor its draft exists, and never publishes. A reference to a document that is not published (the FAQ documents
 *   the pages point to, when they are created in the same run) is saved the way Sanity Studio saves it in a draft:
 *   weak, and made strong when the document is published.
 * Neither mode ever replaces a document: an existing published document or draft is always skipped.
 */
import type { SeedDoc } from "./build.ts";

export type SeedMode = "add-missing" | "drafts-only";
export type SeedPlan = {
  mode: SeedMode;
  /** The seed's ids that are created (without drafts.). */
  ids: string[];
  /** The documents to create, with the _id they get (drafts.<id> in drafts-only). */
  create: SeedDoc[];
  skipped: { id: string; reason: "published" | "draft" }[];
};

const DRAFT = "drafts.";

/** `found` holds every _id Sanity has among the seed's ids and their drafts.<id> (perspective raw). */
export function planSeed(docs: SeedDoc[], found: Iterable<string>, mode: SeedMode): SeedPlan {
  const have = new Set(found);
  const published = new Set([...have].filter((id) => !id.startsWith(DRAFT)));
  const types = new Map(docs.map((d) => [d._id, d._type]));
  const ids: string[] = [];
  const create: SeedDoc[] = [];
  const skipped: SeedPlan["skipped"] = [];
  for (const doc of docs) {
    if (have.has(doc._id)) skipped.push({ id: doc._id, reason: "published" });
    else if (have.has(`${DRAFT}${doc._id}`)) skipped.push({ id: doc._id, reason: "draft" });
    else {
      ids.push(doc._id);
      create.push(mode === "drafts-only" ? (weakRefs({ ...doc, _id: `${DRAFT}${doc._id}` }, published, types) as SeedDoc) : doc);
    }
  }
  if (mode === "drafts-only") assertDraftsOnly(create.map((d) => ({ createIfNotExists: d })));
  return { mode, ids, create, skipped };
}

/** Document references (not photos) to documents that are not published: weak, strengthened on publish. */
function weakRefs(v: unknown, published: Set<string>, types: Map<string, string>): unknown {
  if (Array.isArray(v)) return v.map((x) => weakRefs(x, published, types));
  if (!v || typeof v !== "object") return v;
  const o = v as Record<string, unknown>;
  if (o._type === "reference" && typeof o._ref === "string" && !/^image-/.test(o._ref) && !published.has(o._ref)) {
    const type = types.get(o._ref);
    return { ...o, _weak: true, ...(type ? { _strengthenOnPublish: { type } } : {}) };
  }
  return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, weakRefs(x, published, types)]));
}

/** Throws unless every mutation creates a draft, so a drafts-only run can never publish. */
export function assertDraftsOnly(mutations: Record<string, unknown>[]) {
  for (const m of mutations) {
    const keys = Object.keys(m);
    const doc = (m as { createIfNotExists?: { _id?: unknown } }).createIfNotExists;
    if (keys.length !== 1 || keys[0] !== "createIfNotExists" || typeof doc?._id !== "string" || !doc._id.startsWith(DRAFT)) {
      throw new Error(`drafts-only: refusing a mutation that is not a draft create: ${JSON.stringify(m).slice(0, 120)}`);
    }
  }
}
