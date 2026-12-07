import type { Faq, Img, Rich } from "./types";

/*
 * Content pages written by TTR OS (TTR-3659): new pages its SEO engine drafts in Sanity as type "page", with
 * ids that start with "ttr-seo-". Their text is one Portable Text body (paragraphs, h2/h3/h4, bullet and
 * numbered lists, links, photos). These pure helpers split that body into the site's own sections, so the
 * page renders like a service page: an opening text, a band per h2, the FAQ accordion, related services.
 * Every other CMS page keeps its own layout (components/sections/PageView.tsx). No imports beyond types,
 * so the checks in scripts/check-content-page.ts can run these with plain Node.
 */

/** Marks a page rendered by this template, for TTR OS's design check (TTR-3659). Only ContentPageView prints it. */
export const TTR_DESIGN = "prowildlife-v1";

/** A TTR OS engine document: its id starts with "ttr-seo-" (a draft's with "drafts.ttr-seo-"). */
export const isEngineId = (id: unknown) => typeof id === "string" && /^(drafts\.)?ttr-seo-/.test(id);

type Span = { text?: string };
type Block = { _type?: string; _key?: string; style?: string; listItem?: string; children?: Span[] };

const textOf = (b: unknown) =>
  ((b as Block)?.children ?? [])
    .map((c) => c.text ?? "")
    .join("")
    .trim();
const isHeading = (b: unknown, level: "h2" | "h3") => (b as Block)?._type === "block" && (b as Block).style === level;

/** The same id rule as the blog's h2 anchors (lib/text.ts slugify), kept here so this file needs no imports. */
export const anchorOf = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

export type ContentPart = { heading: string; id: string; body: Rich };
export type ContentFaq = { heading: string; id: string; intro: Rich; items: Faq[] };
export type ContentLayout = {
  /** Text before the first h2: the opening of the page. */
  intro: Rich;
  /** One band per h2, in order (the FAQ h2 is not one of them). */
  parts: ContentPart[];
  /** The h2 about questions with h3 questions under it, as the site's FAQ accordion; null when the text has none. */
  faq: ContentFaq | null;
  /** How many parts come before the FAQ in the text, so it stays where the writer put it (usually all of them). */
  faqAt: number;
  /** Every h2 in page order, for the "In this guide" list (the FAQ included, where it sits). */
  guide: { name: string; id: string }[];
};

/** An h2 that heads the questions: "Frequently asked questions", "Opossum removal questions", "FAQ". */
const FAQ_HEADING = /\bquestions?\b|\bfaqs?\b/i;

/**
 * The body split at each h2. The first h2 about questions whose text has h3 headings becomes the FAQ: each h3 is a
 * question and the text under it, up to the next h3, its answer; text between the h2 and the first h3 is its intro.
 * Anchor ids are unique (a repeated heading gets -2, -3). Words and order are never changed; nothing is dropped.
 */
export function contentLayout(body: Rich | undefined): ContentLayout {
  const blocks = (body ?? []).filter(Boolean);
  const intro: Rich = [];
  const groups: { heading: string; body: Rich }[] = [];
  for (const b of blocks) {
    if (isHeading(b, "h2") && textOf(b)) groups.push({ heading: textOf(b), body: [] });
    else if (groups.length) groups[groups.length - 1].body.push(b);
    else intro.push(b);
  }
  const used = new Map<string, number>();
  const idFor = (name: string) => {
    const base = anchorOf(name) || "section";
    const n = (used.get(base) ?? 0) + 1;
    used.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  };

  const parts: ContentPart[] = [];
  const guide: ContentLayout["guide"] = [];
  let faq: ContentFaq | null = null;
  let faqAt = 0;
  for (const g of groups) {
    const id = idFor(g.heading);
    guide.push({ name: g.heading, id });
    const items: ReturnType<typeof faqItems> = !faq && FAQ_HEADING.test(g.heading) ? faqItems(g.body) : null;
    if (items && items.items.length) {
      faq = { heading: g.heading, id, intro: items.intro, items: items.items };
      faqAt = parts.length;
    }
    else parts.push({ heading: g.heading, id, body: g.body });
  }
  return { intro, parts, faq, faqAt: faq ? faqAt : parts.length, guide };
}

/** h3 questions and their answers; text before the first h3 is the intro. Null when there is no h3, or a question has no answer under it. */
function faqItems(body: Rich): { intro: Rich; items: Faq[] } | null {
  const intro: Rich = [];
  const items: Faq[] = [];
  for (const b of body) {
    if (isHeading(b, "h3") && textOf(b)) items.push({ question: textOf(b), answer: [] });
    else if (items.length) items[items.length - 1].answer.push(b);
    else intro.push(b);
  }
  // A question with no answer under it is not a FAQ: keep the section as plain text.
  if (!items.length || items.some((f) => !f.answer.length)) return null;
  return { intro, items };
}

/** Whether a JSON-LD text already has FAQPage data (a FAQPage object, alone, in a list or in @graph), so the page does not print it twice. */
export function hasFaqSchema(jsonLd: string | undefined): boolean {
  const text = jsonLd?.trim();
  if (!text) return false;
  let v: unknown;
  try {
    v = JSON.parse(text);
  } catch {
    return false;
  }
  const isFaq = (n: unknown): boolean => {
    if (Array.isArray(n)) return n.some(isFaq);
    if (!n || typeof n !== "object") return false;
    const o = n as Record<string, unknown>;
    const t = o["@type"];
    if ((Array.isArray(t) ? t : [t]).includes("FAQPage")) return true;
    return Array.isArray(o["@graph"]) && o["@graph"].some(isFaq);
  };
  return isFaq(v);
}

/** Plain text of a body, for matching it to services. */
export function plainText(body: Rich | undefined): string {
  return (body ?? []).map(textOf).filter(Boolean).join("\n");
}

type ServiceLike = { slug: string; title: string; group: string; animal: string; order: number };

/**
 * The site's own services, closest match first: a service whose animal the page names (its title counts most,
 * then how often the text names it); an "in the attic" page only when the page is about the attic too. Ties keep
 * the site's order. Services the page does not name are left out; when fewer than `count` match, the site's main
 * removal services fill the rest in their usual order, so the row is never half empty.
 */
export function relatedServices<S extends ServiceLike>(services: S[], page: { title: string; text: string }, animalTests: Record<string, RegExp>, count = 3): S[] {
  const title = page.title.toLowerCase();
  const text = page.text.toLowerCase();
  const hits = (re: RegExp, s: string) => s.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : `${re.flags}g`))?.length ?? 0;
  const attic = /\battics?\b/;
  const scored = services
    .map((s, i) => {
      const test = animalTests[s.animal];
      if (!test) return { s, i, score: 0 };
      let score = hits(test, title) * 20 + Math.min(hits(test, text), 15);
      if (score && s.group === "attic") {
        // the attic page only for a page about the attic; above the main page only when the title says attic
        const inTitle = attic.test(title);
        score = inTitle ? score + 25 : hits(attic, text) ? score - 1 : 0;
      }
      return { s, i, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.s.order - b.s.order || a.i - b.i)
    .map((x) => x.s);
  const fill = services.filter((s) => s.group === "removal" && !scored.includes(s));
  return [...scored, ...fill].slice(0, count);
}

/** Pictures the engine put in the body (Sanity type "image", resolved by the query) as the site's photo blocks; other blocks unchanged. */
export function withBodyPhotos(body: Rich, photos: ({ _key?: string } & Partial<Img>)[] | undefined): Rich {
  const byKey = new Map((photos ?? []).filter((p) => p._key && p.src).map((p) => [p._key!, p]));
  return body.flatMap((b) => {
    const o = b as Block;
    if (o._type !== "image") return [b];
    const p = o._key ? byKey.get(o._key) : undefined;
    if (!p?.src) return [];
    const image: Img = { src: p.src, alt: p.alt ?? "", ...(p.width ? { width: p.width } : {}), ...(p.height ? { height: p.height } : {}), ...(p.name ? { name: p.name } : {}) };
    return [{ _type: "altImage" as const, _key: o._key, image }];
  });
}
