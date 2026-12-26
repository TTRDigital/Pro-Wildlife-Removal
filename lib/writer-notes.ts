import { p } from "./data/content/pt.ts";

/**
 * Text that was never meant for a visitor (notes on SEO, keywords, internal links and how an article was researched),
 * plus a few statements that were wrong: how safe rat bait is for pets, and the number of counties served.
 *
 * Sanity holds its own copy of the text and wins over the built-in content (lib/data), and both copies have these lines.
 * So the lists below are applied to whatever a page reads, in hidePlaceholders (lib/placeholders.ts). They match only the
 * exact old text, so an editor's new wording in /cms is left as it is. Once a line is changed in both copies, its entry
 * here can go.
 */

/** Part of a text → what stands there instead ("" takes it out). */
export const REWORDED: readonly (readonly [old: string, now: string])[] = [
  // Headings written for search engines or for the writer
  ["Internal links for further reading", "Further reading"],
  ["Internal links that help you next", "More guides that can help"],
  ["Internal links for more targeted problems", "Guides for more specific problems"],
  ["Internal resources and deeper reading", "Further reading"],
  ["Internal resources and next steps", "Guides and next steps"],
  ["Internal resources that help", "Guides that help"],
  ["Relevant internal resources and where to read more", "Where to read more"],
  ["When to call a pro and which internal resources to use", "When to call a pro and what to read next"],
  ["FAQ modeled on real user question patterns", "Frequently asked questions"],
  ["How exclusion supports local SEO and why that matters to homeowners", "How to choose a local specialist"],
  ["Local SEO and when to call a local specialist", "When to call a local specialist"],
  ["Why locating rat entry points matters for health and local SEO relevance", "Why finding rat entry points matters for your health"],
  ["Local SEO and protecting property value", "Protecting your property value"],
  ["Local service notes for searchers and conversions", "Why cleanup quotes vary by location"],
  ["Local SEO and how location affects the process", "How location affects the process"],
  ["Local SEO and service selection: how to choose a local contractor", "How to choose a local contractor"],
  ["Local SEO and hiring: what to ask a contractor", "What to ask a contractor before you hire"],
  ["Local SEO and how Florida county patterns matter", "How sightings differ across Florida"],
  ["Local SEO note: how we help Florida homeowners", "How we help Florida homeowners"],
  ["Real Customers insights you should know", "What homeowners report online"],

  // Sentences about keywords, search results, the sitemap or the article itself
  [" The primary keyword common wildlife entry points belongs in your plan because addressing the right gap the first time prevents repeat damage and expensive cleanup.", " Closing the right gap the first time prevents repeat damage and expensive cleanup."],
  [" The site search returned two related posts on opossum removal and locations, and the sitemap shows fifty site pages covering attic wildlife, exclusion, and cleanup.", ""],
  [" The site search returned two related posts on opossum removal and locations, and the sitemap shows fifty", " Learn the signs, the first safe steps, and what removal, exclusion and cleanup involve."],
  ["The site’s sitemap shows many related resources, including guides on opossums under crawl spaces and wildlife cleanup costs that will help you plan the full remediation.", "Our guides on opossums under crawl spaces and wildlife cleanup costs will help you plan the full remediation."],
  ["These related posts on the site are useful for readers dealing with attic wildlife and opossums. Each link provides step by step guidance for the issue mentioned.", "These guides go further into opossums and wildlife in the attic."],
  ["in your attic at dusk, the phrase ", "in your attic at dusk, "],
  ["The phrase “squirrels return after removal” captures a common homeowner frustration that often stems from ", "It often stems from "],
  ["The phrase \"squirrels return after removal\"", "Learn why squirrels return after removal, and how to keep them out."],
  ["For local Central Florida homeowners, a common contact number listed in our resources is (844) 264-6254 for Pro Wildlife Removal, who offer inspection, removal, and follow-up exclusion work.", "In Central Florida, call Pro Wildlife Removal at (844) 264-6254 for inspection, removal, and follow-up exclusion work."],
  ["Use the internal resources linked in this article for targeted fixes", "Use the guides linked in this article for targeted fixes"],
  ["Local service pages and clear geographic signals help you find a nearby specialist quickly. When you search for ", "When you search for "],
  [" Locally focused, visible, documented exclusion work also boosts local search relevance when homeowners search for nearby services or prevention guidance.", ""],
  ["When you search for local help, use terms like ", "When you compare local companies, ask what they know about "],
  [" plus your county name to find operators who show local remediation experience.", " in your county and what cleanup work they have done there."],
  ["For local searches, include your city or metro when requesting quotes and read for these signs of competence:", "Include your city or metro when requesting quotes, and look for these signs of competence:"],
  ["From reading dozens of threads, these specific user findings are worth noting.", "These points come up again and again in online threads."],

  // Service area: eight counties (countyGroups in lib/data/content/areas.ts)
  [" and seven more counties.", " and six more counties."],
  ["surrounding communities in Hillsborough, Pinellas, Pasco, Hernando, and Polk counties.", "surrounding communities in Pinellas, Pasco, Hillsborough, Hernando, Citrus, Sumter, Polk and Marion counties."],
  ["works in New Port Richey, FL, Trinity, FL and Tampa, FL.", "works in eight Central Florida counties: Pinellas, Pasco, Hillsborough, Hernando, Citrus, Sumter, Polk and Marion. That includes New Port Richey, Trinity and Tampa."],
  ["Wherever you are in these three towns,", "Wherever you are in these counties,"],

  // Rat bait (source below)
  ["These stations are designed to be challenging for rodents to open and are less accessible to non-target animals.", "These stations are built to be hard for young children and dogs to open."],
];

const EPA_BAIT = "https://www.epa.gov/rodenticides/safely-use-rodent-bait-products";

/** Whole paragraph → its new text, as in pt.ts, so it can carry a link. */
export const REWRITTEN: Readonly<Record<string, string>> = {
  "When used correctly and in accordance with label directions, rat bait stations are designed to be safe for children and pets. Tamper-resistant stations are especially effective at preventing access by non-target animals.":
    `They lower the risk, but they don't remove it. EPA says rat and mouse poison can harm children and pets if it's misused, and that bait stations are labeled by how well they protect young children and dogs. Read the label, and only put bait where children and pets can't get to it ([EPA](${EPA_BAIT})).`,
  "While the bait is toxic to rodents, it is typically less toxic to pets due to differences in size and metabolism. However, it’s essential to prevent pets from accessing the bait to avoid potential risks.":
    `Yes. The bait is poison, and it can harm a pet that eats it. A pet can also be poisoned by eating a dead rodent, so EPA says to remove dead rodents promptly and to put bait only where pets can't get to it ([EPA](${EPA_BAIT})).`,
  // Its last sentence sent readers to "the Rats library", with no link
  "Different climates and building types expose different weak spots. For example, homes with older brick foundations commonly show gaps at mortar joints that rodents use as runs, while Florida-style homes with elevated foundations often face holes under skirting and around HVAC penetrations. Match your inspection focus to local building materials and age. Our pillar resource on rats, located at the Rats library, summarizes region-specific guidance for homeowners.":
    "Different climates and building types expose different weak spots. For example, homes with older brick foundations commonly show gaps at mortar joints that rodents use as runs, while Florida-style homes with elevated foundations often face holes under skirting and around HVAC penetrations. Match your inspection focus to local building materials and age.",
};

/** Whole paragraphs and headings that go, besides any that opens with META_NOTE. */
export const REMOVED: ReadonlySet<string> = new Set([
  "Why are there so few Reddit threads about opossums in attics?",
  "During research, a targeted Reddit search returned no prominent threads about opossums in attics. Homeowners often discuss this in local Facebook or neighborhood groups instead. That lack of broad threads means you may find faster, region-specific advice by contacting local wildlife control or community pages rather than national forums.",
]);

/** Paragraphs that were set as a heading, which left the heading above them bare. */
export const PARAGRAPHS: ReadonlySet<string> = new Set([
  "Fresh squirrel droppings typically have a moist, soft texture. As they age, they can become drier and more brittle. Unlike some other types of animal feces, squirrel poop usually maintains a consistent tubular shape.",
]);

type Block = { _type: "block"; style?: string; children: { text?: string }[] };

/** How a search description that was pasted into an article begins. */
const META_NOTE = "Meta description:";

const isBlock = (v: unknown): v is Block => !!v && typeof v === "object" && (v as Block)._type === "block" && Array.isArray((v as Block).children);
const textOf = (b: Block) => b.children.map((c) => c?.text ?? "").join("");
const isRemoved = (text: string) => REMOVED.has(text) || text.startsWith(META_NOTE);

function editBlock(b: Block): Block {
  const text = textOf(b);
  if (Object.hasOwn(REWRITTEN, text)) {
    const { children, markDefs } = p(REWRITTEN[text])[0] as Block & { markDefs: unknown[] };
    return { ...b, children, markDefs } as Block;
  }
  return PARAGRAPHS.has(text) ? { ...b, style: "normal" } : b;
}

/** `value` with the lists above applied to every text in it; anything else comes back as it is. */
export function withoutWriterNotes<T>(value: T): T {
  if (typeof value === "string") return REWORDED.reduce((t: string, [old, now]) => t.replaceAll(old, now), value) as T;
  if (Array.isArray(value)) return value.filter((x) => !isBlock(x) || !isRemoved(textOf(x))).map(withoutWriterNotes) as T;
  if (!value || typeof value !== "object") return value;
  const edited = isBlock(value) ? editBlock(value) : value;
  return Object.fromEntries(Object.entries(edited).map(([k, x]) => [k, withoutWriterNotes(x)])) as T;
}
