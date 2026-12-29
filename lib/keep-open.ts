/**
 * Pages with advice to seal, screen or mesh the openings in a house, but not a word on the ones that must stay open.
 * Each gets one note at the end of the paragraph that holds these words. It works on Sanity's text and the built-in text alike.
 * A page that already names the dryer vent is left as it is, so once an editor adds a note in /cms, its line here can go.
 * If an editor rewords the paragraph, change the words here too, or the note goes missing.
 */
export const KEEP_OPEN_AFTER: Record<string, string> = {
  // articles
  "how-to-get-rid-of-rats-in-the-house": "heavy-duty wire mesh",
  "how-to-get-rid-of-opossums": "wire mesh and caulk",
  "how-raccoons-enter-homes": "replacing broken vent screens with metal mesh",
  "raccoon-noises-at-night": "replacing broken vent screens with metal mesh",
  "rats-in-the-walls-florida": "leaving none the rats can still use",
  "how-to-catch-a-rat-in-the-house-a-comprehensive-guide-for-florida-homeowners": "sealing any opening larger than",
  "opossums-under-house-crawl-space-removal": "Seal foundation vents",
  "why-squirrels-return-after-removal": "professionally sealed vents",
  // service pages
  "rats-in-attic": "blocks every possible entry",
  "snake-removal": "the fixes UF/IFAS recommends", // the paragraph above the list, whose lines are plain text
  "squirrels-in-attic": "close damaged soffits, vents",
};

/** U.S. Fire Administration and Department of Energy on dryer vents, CPSC and EPA on blocked gas vents. */
export const KEEP_OPEN =
  "Never add a screen or seal to a dryer vent or to the exhaust pipe of a gas water heater, furnace or fireplace: trapped lint can catch fire, and a blocked pipe can send carbon monoxide indoors. If you don't know what a pipe or vent is for, ask a professional first.";

type Block = { _type: "block"; children: { text?: string }[] };
const isBlock = (v: object): v is Block => (v as Block)._type === "block" && Array.isArray((v as Block).children);

/** The article or service page with its note on the vents to keep open, if it needs one. */
export function withKeepOpenNote<T extends { slug: string }>(page: T): T {
  if (!Object.hasOwn(KEEP_OPEN_AFTER, page.slug) || /dryer vent/i.test(JSON.stringify(page))) return page;
  const words = KEEP_OPEN_AFTER[page.slug];
  let added = false;
  const visit = (v: unknown): unknown => {
    if (added || !v || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.map(visit);
    if (!isBlock(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, visit(x)]));
    if (!v.children.map((c) => c.text ?? "").join("").includes(words)) return v;
    added = true;
    return { ...v, children: [...v.children, { _type: "span", _key: "keep-open", marks: [], text: ` ${KEEP_OPEN}` }] };
  };
  return visit(page) as T;
}
