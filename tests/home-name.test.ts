// The home page names the business first, whatever old wording the CMS still holds; an editor's own wording stays.
import { test } from "node:test";
import assert from "node:assert/strict";
import { nameFirst } from "../lib/home-name.ts";
import { home } from "../lib/data/content/home.ts";
import type { PageContent } from "../lib/types.ts";

const NAME = "Pro Wildlife Removal";
const DESCRIPTION =
  "Bat, rat, raccoon, squirrel, snake and opossum removal across 8 Central Florida counties, with every entry point sealed. A free inspection: (844) 264-6254.";
/** The home page as Sanity stores it, with these words. */
const stored = (title: string, heading: string, highlight: string, description: string): PageContent => ({
  ...home,
  hero: { ...home.hero, heading, highlight },
  seo: { ...home.seo, title, description },
});

test("the built-in home page starts with the name everywhere", () => {
  for (const text of [home.seo.title, home.hero.heading, home.seo.description]) assert.ok(text?.startsWith(NAME), text);
  assert.ok(home.hero.heading.includes(home.hero.highlight!));
  assert.ok(home.seo.title.length <= 60 && home.seo.description!.length <= 160);
});

test("each stored old wording becomes the new one, and nothing else on the page changes", () => {
  for (const title of ["Wildlife Removal in Central Florida | Pro Wildlife Removal", "Wildlife Pros in Central Florida | Pro WildLife Removal"]) {
    assert.deepEqual(nameFirst(stored(title, "Wildlife Removal in Central Florida", "Wildlife Removal", DESCRIPTION), home), home);
  }
});

test("an editor's own wording stays, field by field", () => {
  const own = stored("Our own title", "Our own heading", "own", "Our own description.");
  assert.deepEqual(nameFirst(own, home), own);
  const mixed = nameFirst(stored("Our own title", "Wildlife Removal in Central Florida", "Wildlife Removal", "Our own description."), home);
  assert.deepEqual(mixed, { ...home, seo: { ...home.seo, title: "Our own title", description: "Our own description." } });
});
