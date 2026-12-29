import type { PageContent, ProseSection, Rich } from "./types.ts";

/*
 * An addition to one of the site's built-in pages (Sanity type "pageAddition", sanity/schemaTypes/pageAddition.ts), keyed by
 * the page's address: the same contract as Alpha's site, which TTR OS writes after Kia approves a page change (TTR-3812,
 * TTR-5655). The page keeps its own copy. A published addition can replace the H1 (the hero heading), change one sentence of
 * the opening words ("from" to "to", only when "from" is found), put a new first sentence in front of them, and add sections
 * before the page's closing call band, questions and reviews. With no published addition nothing changes, so the site looks
 * exactly the same until Kia approves one. Pure (types only), so node:test can run it.
 */
type Span = { _type?: string; _key?: string; text?: string; marks?: string[] };
type Block = { _type?: string; _key?: string; style?: string; listItem?: string; level?: number; markDefs?: unknown[]; children?: Span[] };

export type AdditionSection = { _key?: string; heading?: string; body?: Block[]; bullets?: string[] };
export type PageAddition = { path: string; h1?: string; firstSentence?: { from: string; to: string }; leadSentence?: string; sections: AdditionSection[] };

/** "/services/bat-removal/tampa-fl" and "services/bat-removal/tampa-fl/" are both "/services/bat-removal/tampa-fl/". */
export function normPath(p: unknown): string {
  const s = String(p ?? "").trim().split(/[?#]/)[0];
  if (!s) return "";
  const inner = s.replace(/^\/+|\/+$/g, "");
  return inner ? `/${inner}/` : "/";
}

const str = (x: unknown): string | undefined => (typeof x === "string" && x.trim() ? x.trim() : undefined);

/** A Sanity document as an addition, or null when it is not one or changes nothing. */
export function cleanAddition(raw: unknown): PageAddition | null {
  const d = (raw ?? {}) as Record<string, unknown>;
  const path = normPath(d.path);
  if (!path) return null;
  const fs = (d.firstSentence ?? {}) as Record<string, unknown>;
  const from = str(fs.from), to = str(fs.to);
  const sections = (Array.isArray(d.sections) ? d.sections : [])
    .map((x) => {
      const s = (x ?? {}) as Record<string, unknown>;
      const body = Array.isArray(s.body) ? (s.body as Block[]) : undefined;
      const bullets = Array.isArray(s.bullets) ? s.bullets.map(str).filter((b): b is string => !!b) : undefined;
      return { _key: str(s._key), heading: str(s.heading), body, bullets } as AdditionSection;
    })
    .filter((s) => s.heading || s.body?.length || s.bullets?.length);
  const a: PageAddition = { path, h1: str(d.h1), firstSentence: from && to ? { from, to } : undefined, leadSentence: str(d.leadSentence), sections };
  return a.h1 || a.firstSentence || a.leadSentence || a.sections.length ? a : null;
}

const textBlocks = (rich: Rich | undefined) => (rich ?? []).filter((b) => (b as Block)._type === "block" && !(b as Block).listItem) as Block[];
const blockText = (b: Block) => (b.children ?? []).map((c) => c.text ?? "").join("");

/** One block with "from" changed to "to": inside one span (marks kept), or across plain spans (merged into one). Null when it can't. */
function swapInBlock(b: Block, from: string, to: string): Block | null {
  const kids = b.children ?? [];
  const i = kids.findIndex((c) => (c.text ?? "").includes(from));
  if (i >= 0) return { ...b, children: kids.map((c, j) => (j === i ? { ...c, text: (c.text ?? "").replace(from, to) } : c)) };
  const plain = kids.every((c) => !(c.marks ?? []).length);
  if (plain && blockText(b).includes(from)) return { ...b, children: [{ _type: "span", _key: kids[0]?._key ?? "addition", text: blockText(b).replace(from, to), marks: [] }] };
  return null;
}

/** The opening texts in reading order: the hero's text, then the first answer or prose section's words. */
function openingRich(page: PageContent): { where: "hero" | number; rich: Rich }[] {
  const out: { where: "hero" | number; rich: Rich }[] = [];
  if (page.hero.text?.length) out.push({ where: "hero", rich: page.hero.text });
  const i = page.sections.findIndex((s) => (s._type === "answerSection" && s.text?.length) || (s._type === "proseSection" && s.body?.length));
  if (i >= 0) {
    const s = page.sections[i];
    out.push({ where: i, rich: (s._type === "answerSection" ? s.text : (s as ProseSection).body) ?? [] });
  }
  return out;
}

/** Sections the added ones go in front of: the page's closing run of call band, questions, reviews and contact. */
const CLOSING = new Set(["ctaSection", "faqSection", "reviewsSection", "contactSection"]);

/** An added section as the site's own prose section (its heading, words and bullet points). */
export function proseOf(s: AdditionSection, i: number): ProseSection {
  const key = (s._key ?? `add${i}`).replace(/[^a-zA-Z0-9-]/g, "").slice(0, 24) || `add${i}`;
  const bullets: Block[] = (s.bullets ?? []).map((t, j) => ({ _type: "block", _key: `${key}-b${j}`, style: "normal", listItem: "bullet", level: 1, markDefs: [], children: [{ _type: "span", _key: `${key}-b${j}s`, text: t, marks: [] }] }));
  return { _type: "proseSection", _key: `addition-${key}`, heading: s.heading, body: [...(s.body ?? []), ...bullets] as Rich };
}

/** The page with its addition applied (a copy). With no addition, the page comes back as it was. The SEO fields are never touched. */
export function withAddition<P extends PageContent>(page: P, a: PageAddition | null): P {
  if (!a) return page;
  const hero = { ...page.hero };
  let sections = [...page.sections];
  if (a.h1) {
    hero.heading = a.h1;
    if (hero.highlight && !a.h1.includes(hero.highlight)) delete hero.highlight;   // the blue words, only when the new heading has them
  }
  const put = (where: "hero" | number, rich: Rich) => {
    if (where === "hero") hero.text = rich;
    else {
      const s = sections[where];
      sections[where] = (s._type === "answerSection" ? { ...s, text: rich } : { ...s, body: rich }) as typeof s;
    }
  };
  const opening = openingRich({ ...page, hero, sections });
  if (a.firstSentence) {
    done: for (const o of opening) {
      for (const b of textBlocks(o.rich)) {
        if (!blockText(b).includes(a.firstSentence.from)) continue;
        const swapped = swapInBlock(b, a.firstSentence.from, a.firstSentence.to);
        if (swapped) put(o.where, o.rich.map((x) => (x === (b as unknown) ? swapped : x)) as Rich);
        break done;
      }
    }
  }
  if (a.leadSentence) {
    const o = openingRich({ ...page, hero, sections })[0];
    const b = o ? textBlocks(o.rich).find((x) => blockText(x).trim()) : undefined;
    if (o && b && !blockText(b).startsWith(a.leadSentence)) {
      const kids = b.children ?? [];
      const lead: Block = { ...b, children: [{ _type: "span", _key: "addition-lead", text: `${a.leadSentence} `, marks: [] }, ...kids] };
      put(o.where, o.rich.map((x) => (x === (b as unknown) ? lead : x)) as Rich);
    }
  }
  if (a.sections.length) {
    let at = sections.length;
    while (at > 0 && CLOSING.has(sections[at - 1]._type)) at--;
    sections = [...sections.slice(0, at), ...a.sections.map(proseOf), ...sections.slice(at)];
  }
  return { ...page, hero, sections };
}
