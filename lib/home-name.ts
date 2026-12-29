import type { PageContent } from "./types";

/**
 * The home page names the business first: in the tab title Google reads, the main heading and the description.
 *
 * Sanity holds its own copy of these and wins over the built-in content (lib/data/content/home.ts), so getPage
 * (lib/content.ts) swaps the stored wordings below for the built-in ones. Only these exact wordings change: an
 * editor's new wording in /cms always wins.
 */
const OLD_TITLES = ["Wildlife Removal in Central Florida | Pro Wildlife Removal", "Wildlife Pros in Central Florida | Pro WildLife Removal"];
const OLD_HEADING = "Wildlife Removal in Central Florida";
const OLD_DESCRIPTION =
  "Bat, rat, raccoon, squirrel, snake and opossum removal across 8 Central Florida counties, with every entry point sealed. A free inspection: (844) 264-6254.";

type Named = Pick<PageContent, "hero" | "seo">;

/** `page` as stored, with each old wording replaced by `named`'s (the built-in home page). */
export function nameFirst<T extends Named>(page: T, named: Named): T {
  const { hero, seo } = page;
  return {
    ...page,
    // The highlighted words belong to the heading, so the two change together.
    hero: hero.heading === OLD_HEADING ? { ...hero, heading: named.hero.heading, highlight: named.hero.highlight } : hero,
    seo: {
      ...seo,
      title: OLD_TITLES.includes(seo.title) ? named.seo.title : seo.title,
      description: seo.description === OLD_DESCRIPTION ? named.seo.description : seo.description,
    },
  };
}
