/**
 * The JSON-LD a page or post keeps in its own `seo.schema` field, checked before the site prints it in place of its own.
 * Accepted: one object with an @type, a list of such objects, or (TTR-3659) a schema.org @graph object, the shape TTR OS
 * writes: { "@context": ..., "@graph": [ { "@type": ... }, ... ] }. Anything else returns null and the site prints its own data.
 * No imports, so the check can be tested on its own (tests/custom-schema.test.ts).
 */
type Node = Record<string, unknown>;
const isNode = (x: unknown): x is Node => !!x && typeof x === "object" && !Array.isArray(x) && "@type" in x;
const isGraph = (x: unknown): x is Node =>
  !!x && typeof x === "object" && !Array.isArray(x) && Array.isArray((x as Node)["@graph"]) && ((x as Node)["@graph"] as unknown[]).length > 0 && ((x as Node)["@graph"] as unknown[]).every(isNode);

export function parseCustomSchema(text: string | undefined): Node | Node[] | null {
  const t = text?.trim();
  if (!t) return null;
  try {
    const v: unknown = JSON.parse(t);
    if (Array.isArray(v)) return v.length && v.every(isNode) ? (v as Node[]) : null;
    return isNode(v) || isGraph(v) ? v : null;
  } catch {
    return null;
  }
}
