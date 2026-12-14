import type { Card, Img, PageContent, Post, Rich, Section } from "./types";

/*
 * Page additions (Sanity type "pageAddition", TTR-4331; the same change as Alpha, Beverly, Diamond and Ideal).
 * TTR OS fixes a page whose H1 or opening words it cannot edit as text by saving an addition for the page's
 * address. The site applies it on top of the page's own content, inside the page's own template (no new design):
 * - `h1` replaces the hero heading (the H1);
 * - `intro` replaces the opening words under it; or `firstSentence` {from, to} changes one sentence in them, matched
 *   across bold and link spans (not found: nothing changes, so a stale draft never garbles the page); or
 *   `leadSentence` is put in front of them (after any italic byline or leading H2);
 * - `sections` are added before the page's closing questions, reviews and call to action, as the site's own
 *   sections (text: proseSection, with a photo: splitSection, cards: cardsSection). On a blog post they join the
 *   article text, before its closing call to action.
 * An addition with nothing filled in changes nothing. Only a published addition is read (lib/content.ts); a signed
 * TTR OS preview shows the draft. Pure (types only), so the tests load it directly.
 */

type Span = { _type: string; _key?: string; text?: string; marks?: string[] };
type Block = { _type: string; _key?: string; style?: string; listItem?: string; level?: number; markDefs?: unknown[]; children?: Span[] };

type SectionDoc = {
  _key?: string;
  heading?: string | null;
  body?: Rich | null;
  bullets?: (string | null)[] | null;
  image?: Partial<Img> | null;
  cards?: { _key?: string; title?: string | null; text?: string | null; href?: string | null }[] | null;
};

/** An addition to an existing page (Sanity type "pageAddition"). */
export type PageAdditionDoc = {
  _id: string;
  path?: string | null;
  h1?: string | null;
  intro?: Rich | null;
  firstSentence?: { from?: string | null; to?: string | null } | null;
  leadSentence?: string | null;
  sections?: SectionDoc[] | null;
};

const IMG = `{ "src": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "name": asset->originalFilename }`;
const RICH = `[]{ _type == "altImage" => { "_type": "altImage", _key, caption, "image": ${IMG} }, _type != "altImage" => @ }`;
/** The page's addition, newest first (a signed preview reads drafts over published). */
export const PAGE_ADDITION_QUERY = `*[_type == "pageAddition" && path == $path] | order(_updatedAt desc)[0]{
  _id, path, h1, "intro": intro${RICH}, firstSentence{ from, to }, leadSentence,
  sections[]{ _key, heading, "body": body${RICH}, bullets, "image": image${IMG}, cards[]{ _key, title, text, href } }
}`;

/* ---------- helpers ---------- */

const isBlock = (b: unknown): b is Block => !!b && typeof b === "object" && (b as Block)._type === "block";
const textOf = (b: Block) => (b.children ?? []).map((c) => c.text ?? "").join("");
const hasText = (body: Rich | null | undefined): body is Rich => Array.isArray(body) && body.some((b) => isBlock(b) && textOf(b).trim() !== "");
const isPara = (b: unknown): b is Block => isBlock(b) && (!b.style || b.style === "normal") && !b.listItem;
const para = (key: string, text: string, listItem?: "bullet"): Block => ({
  _type: "block",
  _key: key,
  style: "normal",
  markDefs: [],
  children: [{ _type: "span", _key: `${key}s`, text, marks: [] }],
  ...(listItem ? { listItem, level: 1 } : {}),
});
const isLink = (h: string) => /^(\/([a-z0-9-]+\/)*|https:\/\/[^\s]+)$/.test(h);

/* ---------- sections ---------- */

/** The addition's sections as the site's own sections. Sections without a heading are left out. */
export function mapSections(list: SectionDoc[] | null | undefined, prefix = ""): Section[] {
  const out: Section[] = [];
  (list ?? []).forEach((s, i) => {
    const heading = s?.heading?.trim();
    if (!heading) return;
    const k = `${prefix}${s._key || `s${i}`}`;
    const bullets = (s.bullets ?? []).map((b) => (b ?? "").trim()).filter(Boolean);
    const body = hasText(s.body) ? s.body : undefined;
    const image = s.image?.src ? ({ ...s.image, alt: s.image.alt ?? "" } as Img) : undefined;
    const cards: Card[] = (s.cards ?? []).flatMap((c, j) => {
      const title = c?.title?.trim();
      if (!title) return [];
      const href = c.href?.trim();
      return [{ title, ...(c.text?.trim() ? { text: [para(`${k}c${j}t`, c.text.trim())] as unknown as Rich } : {}), ...(href && isLink(href) ? { href } : {}) }];
    });
    let headed = false;
    if (body || bullets.length || image) {
      headed = true;
      if (image) out.push({ _type: "splitSection", _key: k, heading, ...(body ? { body } : {}), ...(bullets.length ? { checklist: bullets } : {}), image });
      else out.push({ _type: "proseSection", _key: k, heading, body: [...(body ?? []), ...(bullets.map((b, j) => para(`${k}l${j}`, b, "bullet")) as unknown as Rich)] });
    }
    if (cards.length) out.push({ _type: "cardsSection", _key: `${k}-cards`, ...(headed ? {} : { heading }), variant: "icon", cards });
  });
  return out;
}

/** Does this addition change anything? An addition with nothing filled in shows nothing. */
export function hasAddition(doc: PageAdditionDoc | null | undefined): doc is PageAdditionDoc {
  return Boolean(
    doc &&
      (doc.h1?.trim() || hasText(doc.intro) || doc.leadSentence?.trim() || (doc.firstSentence?.from?.trim() && doc.firstSentence.to?.trim()) || mapSections(doc.sections).length),
  );
}

/* ---------- the opening words ---------- */

/**
 * Replaces the first `from` in a paragraph's spans, also when it crosses bold or link spans. Inside one span: replaced
 * in place, keeping that span's marks. Across spans: the text before and after keeps its marks and the new words go
 * between them as plain text. Returns null when `from` is not in the paragraph.
 */
export function replaceAcrossSpans<S extends Span>(kids: S[], from: string, to: string): S[] | null {
  const texts = kids.map((c) => (typeof c.text === "string" ? c.text : ""));
  const at = texts.join("").indexOf(from);
  if (at < 0 || !from) return null;
  const end = at + from.length;
  const starts: number[] = [];
  texts.reduce((n, t) => (starts.push(n), n + t.length), 0);
  const si = starts.findIndex((st, k) => at >= st && at < st + texts[k].length);
  const ei = starts.findIndex((st, k) => end > st && end <= st + texts[k].length);
  if (si < 0 || ei < 0) return null;
  if (si === ei) return kids.map((c, k) => (k === si ? { ...c, text: texts[k].slice(0, at - starts[k]) + to + texts[k].slice(end - starts[k]) } : c));
  const before = texts[si].slice(0, at - starts[si]);
  const after = texts[ei].slice(end - starts[ei]);
  const out: S[] = [...kids.slice(0, si)];
  if (before) out.push({ ...kids[si], text: before });
  out.push({ _type: "span", _key: `${kids[si]._key || "s"}-new`, text: to, marks: [] } as unknown as S);
  if (after) out.push({ ...kids[ei], text: after });
  return [...out, ...kids.slice(ei + 1)];
}

/** An italic byline ("By ... Updated ...") is not the opening words. */
const byline = (b: Block) => (b.children ?? []).every((c) => !(c.text ?? "").trim() || (c.marks ?? []).includes("em")) && /^\s*By\s/.test(textOf(b));

/** The first-sentence change and the lead sentence on some opening words. Null when the text has no paragraph. */
function opening(body: Rich, add: PageAdditionDoc): Rich | null {
  const blocks = body as unknown as Block[];
  const bi = blocks.findIndex((b) => isPara(b) && textOf(b).trim() !== "" && !byline(b));
  if (bi < 0) return null;
  let out = blocks;
  const from = add.firstSentence?.from?.trim();
  const to = add.firstSentence?.to?.trim();
  if (from && to) {
    let done = false;
    out = out.map((b, i) => {
      if (done || i < bi || !isBlock(b) || !b.children) return b;
      const kids = replaceAcrossSpans(b.children, from, to);
      if (!kids) return b;
      done = true;
      return { ...b, children: kids };
    });
  }
  const lead = add.leadSentence?.trim();
  if (lead) out = out.map((b, i) => (i === bi ? { ...b, children: [{ _type: "span", _key: "addition-lead", text: `${lead} `, marks: [] }, ...(b.children ?? [])] } : b));
  return out as unknown as Rich;
}

/** Text fields of a section that can hold the opening words, in reading order. */
const TEXT_FIELDS = ["intro", "text", "body"] as const;

/* ---------- pages ---------- */

const CLOSING_TYPES = new Set(["faqSection", "ctaSection", "reviewsSection", "contactSection", "postsSection", "areasSection", "locationsSection"]);

/**
 * Where the page's closing part starts (added sections go before it): the run at the end of service areas, reviews,
 * questions, related posts and the call to action. A cards section in that run (related links after the FAQ) belongs
 * to it when questions or reviews come before it.
 */
export function closingStart(sections: Section[]): number {
  let i = sections.length;
  while (i > 0) {
    const t = sections[i - 1]._type;
    const tail = t === "cardsSection" && sections.slice(0, i - 1).some((s, j) => j >= closingCore(sections) && (s._type === "faqSection" || s._type === "reviewsSection"));
    if (!CLOSING_TYPES.has(t) && !tail) break;
    i--;
  }
  return i;
}

/** The first of the page's closing questions or reviews (index of the page's length when it has none). */
function closingCore(sections: Section[]): number {
  const at = sections.findIndex((s, j) => (s._type === "faqSection" || s._type === "reviewsSection") && sections.slice(j).every((x) => CLOSING_TYPES.has(x._type) || x._type === "cardsSection"));
  return at < 0 ? sections.length : at;
}

/**
 * A page with its addition: the H1, the opening words (under the H1, or in the first section with words when the
 * hero has none), and the new sections before the closing ones. Everything else stays as it is. No addition, or one
 * with nothing filled in: the same page object.
 */
export function applyAddition<P extends PageContent>(page: P, add: PageAdditionDoc | null | undefined): P {
  if (!hasAddition(add)) return page;
  const h1 = add.h1?.trim();
  // The H1 is the hero heading; a highlight is a part of that heading, so a new H1 replaces both.
  const hero = h1 ? { ...page.hero, heading: h1, highlight: undefined } : { ...page.hero };
  let sections = [...page.sections];
  if (hasText(add.intro)) hero.text = add.intro;
  else if ((add.firstSentence?.from?.trim() && add.firstSentence.to?.trim()) || add.leadSentence?.trim()) {
    const own = hasText(hero.text) ? opening(hero.text, add) : null;
    if (own) hero.text = own;
    else {
      // No words under the H1: the opening words are the first section's text.
      for (let i = 0; i < sections.length; i++) {
        const s = sections[i] as unknown as Record<string, unknown>;
        const field = TEXT_FIELDS.find((f) => hasText(s[f] as Rich));
        if (!field) continue;
        const next = opening(s[field] as Rich, add);
        if (!next) continue;
        sections[i] = { ...s, [field]: next } as unknown as Section;
        break;
      }
    }
  }
  const extra = mapSections(add.sections, "add-");
  if (extra.length) {
    const at = closingStart(sections);
    // Bands alternate: the first new one is the opposite of the section above it.
    const above = [...sections.slice(0, at)].reverse().find((s) => "tone" in s && s.tone) as { tone?: string } | undefined;
    let tone: "white" | "tint" = above?.tone === "white" ? "tint" : "white";
    const toned = extra.map((s) => {
      const t = { ...s, tone } as Section;
      tone = tone === "white" ? "tint" : "white";
      return t;
    });
    sections = [...sections.slice(0, at), ...toned, ...sections.slice(at)];
  }
  return { ...page, hero, sections };
}

/** Before a post's closing call to action: its last h2, when that part is a few lines asking to call. */
const CLOSING = /\b(call|contact|schedule|book|free inspection|get help)\b/i;

/** A blog post with its addition: the H1 is its title, the opening words its first paragraph, the sections join the text. */
export function applyAdditionToPost<T extends Post>(post: T, add: PageAdditionDoc | null | undefined): T {
  if (!hasAddition(add)) return post;
  const h1 = add.h1?.trim();
  let body = post.body;
  if (hasText(add.intro)) {
    // The new opening words take the place of the text before the first h2.
    const blocks = body as unknown as Block[];
    const firstH2 = blocks.findIndex((b) => isBlock(b) && b.style === "h2");
    body = [...add.intro, ...(firstH2 < 0 ? [] : body.slice(firstH2))] as Rich;
  } else body = opening(body, add) ?? body;
  const extra = mapSections(add.sections, "add-");
  if (extra.length) {
    const blocks = extra.flatMap((s, i): unknown[] => {
      const head = { _type: "block", _key: `add-${i}h`, style: "h2", markDefs: [], children: [{ _type: "span", _key: `add-${i}hs`, text: (s as { heading?: string }).heading ?? "", marks: [] }] };
      if (s._type === "cardsSection") return [...((s as { heading?: string }).heading ? [head] : []), ...s.cards.flatMap((c, j) => [para(`add-${i}c${j}`, c.title), ...((c.text ?? []) as unknown[])])];
      if (s._type === "splitSection") return [head, ...((s.body ?? []) as unknown[]), ...(s.checklist ?? []).map((b, j) => para(`add-${i}l${j}`, b, "bullet"))];
      if (s._type === "proseSection") return [head, ...((s.body ?? []) as unknown[])];
      return [];
    });
    const list = body as unknown as Block[];
    const lastH2 = list.map((b) => (isBlock(b) ? b.style : "")).lastIndexOf("h2");
    const tail = lastH2 >= 0 ? list.slice(lastH2 + 1) : [];
    const closing = lastH2 > 0 && tail.length <= 3 && !tail.some((b) => isBlock(b) && b.listItem) && CLOSING.test(tail.map((b) => (isBlock(b) ? textOf(b) : "")).join(" "));
    const at = closing ? lastH2 : list.length;
    body = [...body.slice(0, at), ...(blocks as Rich), ...body.slice(at)] as Rich;
  }
  return { ...post, title: h1 || post.title, body };
}
