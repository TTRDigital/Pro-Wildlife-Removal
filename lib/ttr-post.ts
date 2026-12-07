import type { Faq, Img, Post, Rich } from "./types.ts";
import library from "../public/images/library/library.json" with { type: "json" };

/*
 * Posts TTR OS writes (TTR-3659). TTR OS stores a new post in Sanity with an id starting "ttr-seo-" (a draft:
 * "drafts.ttr-seo-..."), as plain Portable Text: no photo, no author, and the FAQ as an "H2 + H3 questions" run
 * at the end of the body. Only those posts get the content page design (components/sections/TtrPost.tsx); the
 * site's own posts keep their template. Pure helpers: they rearrange the post's own blocks and pick the
 * client's own photos. No words are added or changed.
 */

export const TTR_DESIGN = "prowildlife-v2";

export const isTtrPost = (p: Pick<Post, "id"> | null | undefined) => !!p?.id && /^(drafts\.)?ttr-seo-/.test(p.id);

type Block = { _type?: string; style?: string; children?: { text?: string }[]; listItem?: string };
const textOf = (b: unknown) => ((b as Block).children ?? []).map((c) => c.text ?? "").join("").trim();
const styleOf = (b: unknown) => ((b as Block)._type === "block" && !(b as Block).listItem ? ((b as Block).style ?? "normal") : "");

/** The FAQ the writer put in the body (an H2 like "Frequently asked questions" with H3 questions) as accordion items. */
export function splitFaq(body: Rich): { body: Rich; faq: Faq[] } {
  // "Frequently asked questions" first, then any other heading about questions that holds H3 questions.
  const heads = body.map((b, i) => ({ b, i })).filter(({ b }) => styleOf(b) === "h2" && /frequently asked|faq|questions/i.test(textOf(b)));
  heads.sort((x, y) => Number(/frequently asked|faq/i.test(textOf(y.b))) - Number(/frequently asked|faq/i.test(textOf(x.b))) || x.i - y.i);
  for (const { i: at } of heads) {
    let end = body.findIndex((b, i) => i > at && styleOf(b) === "h2");
    if (end < 0) end = body.length;
    const faq: Faq[] = [];
    let ok = true;
    for (const b of body.slice(at + 1, end)) {
      if (styleOf(b) === "h3" || styleOf(b) === "h4") faq.push({ question: textOf(b), answer: [] });
      else if (faq.length) faq[faq.length - 1].answer.push(b);
      else ok = false; // text before the first question: not an FAQ, leave the section as it is
    }
    const items = faq.filter((f) => f.answer.length);
    if (ok && items.length >= 2 && items.length === faq.length) return { body: [...body.slice(0, at), ...body.slice(end)], faq: items };
  }
  return { body, faq: [] };
}

/** The body cut at its H2s: the opening, then one part per section (heading included). */
export function sections(body: Rich): { title: string; blocks: Rich }[] {
  const out: { title: string; blocks: Rich }[] = [{ title: "", blocks: [] }];
  for (const b of body) {
    if (styleOf(b) === "h2") out.push({ title: textOf(b), blocks: [b] });
    else out[out.length - 1].blocks.push(b);
  }
  return out.filter((s) => s.blocks.length);
}

/** Characters of text in some blocks. */
export const chars = (blocks: Rich) => blocks.reduce((n, b) => n + textOf(b).length, 0);

type LibraryPhoto = { file: string; folder: string; caption: string; width: number; height: number };
const LIBRARY = library as LibraryPhoto[];

/** Words in a post's title or address that point to a folder of the client's photos. Never ducks or birds (Kia, Sep 1). */
const FOLDERS: { folder: string; words: RegExp }[] = [
  { folder: "Armadillos", words: /armadillo/ },
  { folder: "Squirrels", words: /squirrel/ },
  { folder: "Rats", words: /\brat|rodent|mouse|mice/ },
  { folder: "Bats", words: /\bbat/ },
  { folder: "Raccoons", words: /raccoon/ },
  { folder: "Opossums", words: /opossum|possum/ },
  { folder: "Snakes", words: /snake/ },
  { folder: "Bees and wasps", words: /\bbee|wasp|hornet/ },
  { folder: "Attic and damage", words: /attic|damage|insulation|droppings|poop|cleanup|smell/ },
];

const toImg = (p: LibraryPhoto): Img => ({ src: p.file, alt: p.caption, width: p.width, height: p.height, name: p.file.split("/").pop() });

/** n of the client's own photos for a post: its animal first, then attic and damage, then raccoons. Landscape first. */
export function photosFor(topic: string, n: number): Img[] {
  const t = topic.toLowerCase();
  const folders = [...FOLDERS.filter((f) => f.words.test(t)).map((f) => f.folder), "Attic and damage", "Raccoons"];
  const seen = new Set<string>();
  const out: Img[] = [];
  for (const folder of folders) {
    const list = LIBRARY.filter((p) => p.folder === folder && !seen.has(p.file)).sort((a, b) => b.width / b.height - a.width / a.height);
    for (const p of list) {
      if (out.length >= n) return out;
      seen.add(p.file);
      out.push(toImg(p));
    }
  }
  return out;
}

/** Josh Holmberg, as the site's older posts name him, with his own photo from the library. */
export const AUTHOR = {
  name: "Josh Holmberg",
  role: "Pro Wildlife Removal",
  photo: toImg(LIBRARY.find((p) => /josh-holmberg-with-an-opossum/.test(p.file))!),
};

export const CREW_PHOTOS: Img[] = LIBRARY.filter((p) => p.folder === "Team and trucks").map(toImg);
