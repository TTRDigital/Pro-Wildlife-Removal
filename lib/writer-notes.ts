import { BONNETED_BAT } from "./data/content/notes.ts";
import { p } from "./data/content/pt.ts";

/**
 * Text that was never meant for a visitor (notes on SEO, keywords, internal links and how an article was researched),
 * plus statements that were wrong: how safe rat bait is for pets, the number of counties served, and when Florida allows
 * bats to be excluded from a building. Slips of the pen and links that were missing or swapped are here too.
 *
 * Sanity holds its own copy of the text and wins over the built-in content (lib/data), and both copies have these lines.
 * So the lists below are applied to whatever a page reads, in hidePlaceholders (lib/placeholders.ts). They match only the
 * exact old text, so an editor's new wording in /cms is left as it is. That also means that an old statement shows again
 * if an editor changes another word in the same line, so correct the statement in /cms too. Once a line is changed in both
 * copies, its entry here can go.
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
  ["From reading dozens of threads, these specific user findings are worth noting.", "These are points that homeowners raised in online threads."],

  // Service area: eight counties (countyGroups in lib/data/content/areas.ts)
  [" and seven more counties.", " and six more counties."],
  ["surrounding communities in Hillsborough, Pinellas, Pasco, Hernando, and Polk counties.", "surrounding communities in Pinellas, Pasco, Hillsborough, Hernando, Citrus, Sumter, Polk and Marion counties."],
  ["works in New Port Richey, FL, Trinity, FL and Tampa, FL.", "works in eight Central Florida counties: Pinellas, Pasco, Hillsborough, Hernando, Citrus, Sumter, Polk and Marion. That includes New Port Richey, Trinity and Tampa."],
  ["Wherever you are in these three towns,", "Wherever you are in these counties,"],

  // Rat bait (source below)
  ["These stations are designed to be challenging for rodents to open and are less accessible to non-target animals.", "These stations are built to be hard for young children and dogs to open."],

  // When Florida allows bat exclusion (sources below)
  ["That affects what you can do, when you can act, and who can legally perform exclusions. Practical consequences include required waiting periods during maternity season, limits on lethal control,", "That affects what you can do and when you can act. Practical consequences include a ban on bat exclusion from April 16 to August 14 without a state permit, a ban on killing bats,"],
  ["Contractor credentials and failed exclusions:", "Failed exclusions:"],
  ["hiring a large pest company that performed exclusion work without proper bat-specific licensure, then returned to find bats had reentered", "hiring a large pest company, then returned to find bats had reentered"],
  ["hiring experienced, properly credentialed bat professionals.", "hiring people with bat experience."],
  ["Ask for state or county bat-exclusion credentials and proof of insurance.", "Ask for proof of insurance, and for the FWC permit if anyone offers to exclude bats between April 16 and August 14."],
  ["hiring a properly credentialed technician,", "hiring a technician who follows the state's bat rules,"],
  ["That is why professionals use one-way exclusion devices only when the pups are old enough to follow or when law and good practice permit it. Sealing a roost without this timing risks trapping pups and may violate state regulations.", "That is why Florida allows one-way exclusion devices only from August 15 to April 15, unless the state issues a permit. Sealing a roost during maternity season can trap the pups inside."],
  ["professionals often document emergence, estimate pup age, and plan exclusions for late summer when pups can exit on their own.", "professionals document emergence and plan the exclusion for August 15 or later, when Florida allows it again."],
  ["Devices are timed to let adults leave while preventing returns, but only when pups can keep up.", "The devices let bats leave and keep them from coming back. In Florida they can't go up from April 16 to August 14 without a state permit."],
  ["At the same time, several bat species have protected status or local timing restrictions that prohibit exclusion during peak pup dependency.", "At the same time, it's illegal in Florida to kill bats at any time of year, and from April 16 to August 14 it's also illegal to exclude them without a state permit."],
  ["A qualified technician determines whether pups are present and estimates their age. That assessment guides whether exclusion can happen now or must wait. In many service records one-way exclusions are scheduled only after monitoring shows pups are fledging or when legal windows open.", "A qualified technician identifies the species and checks for pups. The date decides whether exclusion can happen now: from April 16 to August 14 it has to wait, even if no pups are seen, unless the state has issued a permit."],
  ["Technicians assess pup size and behavior during monitoring to choose the right exclusion date.", "In Florida, exclusion still has to wait until August 15 unless the state has issued a permit, even if the pups can already fly."],
  ["Several bat species are protected under state and federal guidelines.", "Killing bats is illegal in Florida all year. Excluding them from a building is illegal from April 16 to August 14 without a state permit."],
  ["Excluding occupied roosts during maternity season", "Excluding occupied roosts during Florida's maternity season, April 16 to August 14,"],
  ["Excluding a roost during maternity season", "Excluding a roost during Florida's maternity season, April 16 to August 14,"],
  ["In many cases one-way exclusion devices are scheduled during evening emergence to avoid trapping young inside.", "One-way exclusion devices can go up from August 15 to April 15. For the rest of the year Florida bans the devices without a state permit, because pups that can't fly yet would be trapped inside."],
  ["professionally excludes an attic after the correct season", "professionally excludes the bats between August 15 and April 15"],
  ["Exclusion legality and timing may vary by region during maternity season; consult Bat Conservation at ", "In Florida, exclusion has to wait from April 16 to August 14 unless the state issues a permit. For more on bats, see "],
  ["If exclusion is done during the permitted season,", "If exclusion is done when Florida allows it, from August 15 to April 15,"],
  ["Bat colonies often have pups and legal restrictions prevent exclusion during maternity periods in many areas.", "Florida bans bat exclusion from April 16 to August 14 without a state permit, because pups that can't fly yet would be trapped inside."],
  ["That is why some homeowners asked whether to wait a few months for exclusion; delaying can be safer for bats but risks continued contamination, so consult a bat professional about local timing.", "If you find bats during those months, guano keeps building up while you wait. Have the attic inspected right away, so the exclusion can start soon after August 15."],
  ["Call a qualified bat-exclusion professional to verify active roosts and seal entry", "Call a qualified bat-exclusion professional to verify active roosts and, outside Florida's maternity season (April 16 to August 14), exclude the bats and seal entry"],
  ["Start with a professional inspection and exclusion work. Delaying often increases cleanup scope and cost", "Start with a professional inspection, and plan the exclusion outside Florida's maternity season, April 16 to August 14. Delaying longer than the law requires often increases cleanup scope and cost"],
  // A table cell
  ["Generally permitted year round, but timing related to repairs", "Allowed most of the year, but not for bats from April 16 to August 14 without a state permit"],
  ["Prioritize sealing all entry points first;", "Prioritize exclusion first, and seal the entry points once the bats are out;"],
  ["Maternity season concentrates colony size and makes exclusions legally sensitive in many areas. That seasonal timing is one reason professionals sometimes delay exclusion until it is both safe for pups and permitted by local rules.", "Colonies are largest during maternity season, and from April 16 to August 14 Florida bans exclusion without a state permit. That is why the work often has to wait until August 15."],
  ["Technicians monitor emergence to plan exclusions at legal and effective times.", "Technicians monitor emergence and plan the exclusion for a date between August 15 and April 15, when Florida allows it."],
  ["Because of that seasonality, exclusions must be timed correctly under local wildlife rules.", "That is why Florida bans exclusion from April 16 to August 14 without a state permit."],
  ["Sealing at the wrong time can trap animals inside and may violate local regulations during maternity periods.", "It can trap them inside, where they die. From April 16 to August 14, even one-way devices are illegal in Florida without a state permit."],

  // Slips of the pen
  ["physical exclusion and habitat modification work and habitat modification.", "physical exclusion and habitat modification work."],
  ["Limit access to effected rooms", "Limit access to affected rooms"],
  ["nasal smell of urine", "the smell of urine"],
  ["hire a prospector to determine", "hire an inspector to determine"],
  ["From our project notes and industry sources: typical rodent litter sizes", "Typical rodent litter sizes"],
];

const EPA_BAIT = "https://www.epa.gov/rodenticides/safely-use-rodent-bait-products";

// Florida's rule is 68A-9.010, F.A.C.: no device or material that keeps bats from entering or leaving a roost from April 16
// through August 14. FWC, the state wildlife agency, explains it on these pages.
const FWC_BATS = "https://myfwc.com/conservation/you-conserve/wildlife/bats/";
const FWC_BUILDINGS = "https://myfwc.com/conservation/you-conserve/wildlife/bats/bats-in-buildings/";
const FWC_SEASON = "https://myfwc.com/news/all-news/bat-maternity-0426/";
// The one bat that can't be excluded in any season, per the University of Florida
const UF_BATS = "https://ask.ifas.ufl.edu/publication/UW548";
const BONNETED_BAT_SOURCED = `${BONNETED_BAT.slice(0, -1)} ([UF/IFAS](${UF_BATS})).`;

/** Whole paragraph → its new text, as in pt.ts, so it can carry a link. */
export const REWRITTEN: Readonly<Record<string, string>> = {
  "When used correctly and in accordance with label directions, rat bait stations are designed to be safe for children and pets. Tamper-resistant stations are especially effective at preventing access by non-target animals.":
    `They lower the risk, but they don't remove it. EPA says rat and mouse poison can harm children and pets if it's misused, and that bait stations are labeled by how well they protect young children and dogs. Read the label, and only put bait where children and pets can't get to it ([EPA](${EPA_BAIT})).`,
  "While the bait is toxic to rodents, it is typically less toxic to pets due to differences in size and metabolism. However, it’s essential to prevent pets from accessing the bait to avoid potential risks.":
    `Yes. The bait is poison, and it can harm a pet that eats it. A pet can also be poisoned by eating a dead rodent, so EPA says to remove dead rodents promptly and to put bait only where pets can't get to it ([EPA](${EPA_BAIT})).`,
  // Florida bat laws guide
  "Do not attempt lethal control unless explicitly authorized: Most bats are not pests that can be killed at will. Federal protections apply to some species and state rules and local ordinances commonly prohibit killing or injuring roosting bats.":
    `**Don't kill or harm bats:** Killing bats is illegal in Florida, and so is using pesticides or poison to harm, kill or deter them ([FWC](${FWC_BATS})). Some species have federal protection too. The Florida bonneted bat is endangered, and it can't be excluded at any time of year ([UF/IFAS](${UF_BATS})).`,
  "Maternity season limits exclusions: Excluding bats during maternity months can trap young inside and violate laws or accepted guidance. Trained wildlife professionals use one-way devices and timed exclusions to avoid this problem.":
    `**No exclusion in maternity season:** From April 16 to August 14, it's illegal to exclude bats from a building without a state permit. Pups that can't fly yet would be trapped inside ([FWC](${FWC_SEASON})).`,
  "Monitoring window or one-way devices: If pups are present, the technician may install one-way exclusion devices and monitor until juveniles can leave, following state-recommended timing windows.":
    `**One-way devices:** From August 15 to April 15, the technician can put one-way devices on the openings the bats use. The devices stay up for at least four nights, with overnight lows forecast at 50°F or above, and they have to be down again by April 15. From April 16 to August 14 this step waits, unless the state has issued a permit ([FWC](${FWC_SEASON})).`,
  "Timing depends on species, season, and whether pups are present. Professionals often perform inspections and, if juveniles are present, use one-way devices and monitor until offspring are flight-ready. Ask any contractor for their written timing policy and species assessment before work begins.":
    `It depends on the date and the species. Most bats can be excluded from August 15 to April 15. From April 16 to August 14 it's illegal without a state permit, so the work usually waits until August 15. The one-way devices then stay up for at least four nights, with overnight lows forecast at 50°F or above ([FWC](${FWC_SEASON})).`,
  "Yes, but verify the company holds the appropriate bat exclusion credentials or wildlife-control license required by local and state rules. Reddit reports show homeowners who hired general pest providers later found those crews lacked bat-specific licensing, which increased risk of failed exclusions and damage. Demand documentation and references for bat-specific work.":
    `Yes, but the company has to follow the state's bat rules. Ask when it will do the exclusion and how long the one-way devices will stay up. If it offers a date between April 16 and August 14, ask to see the FWC permit ([FWC](${FWC_SEASON})). Ask for references for bat work too.`,
  "Not always. Exclusion is legal when it follows state and federal rules, avoids harming juveniles, and is performed by allowed methods. Illegal exclusion usually involves killing bats or sealing pups inside. Good documentation and use of trained technicians reduce legal exposure.":
    `It depends on the date and the species. From April 16 to August 14 it's illegal without a state permit. From August 15 to April 15 it's legal for most bats, with one-way devices left up for at least four nights and overnight lows forecast at 50°F or above ([FWC](${FWC_SEASON})). ${BONNETED_BAT_SOURCED} Killing bats is illegal all year.`,
  // Bat maternity season guide
  "Maternity season typically spans late spring through mid to late summer, with peak pup rearing in June and July in many parts of the United States. Timing varies by species and region, so local guidance matters. During those weeks a maternity colony can balloon in size as adult females roost together and raise pups that cannot fly for several weeks.":
    `In Florida, bat maternity season runs from April 16 to August 14. In that time it's illegal to exclude bats from a building without a state permit ([FWC](${FWC_SEASON})). A maternity colony can balloon in size as adult females roost together and raise pups that cannot fly for several weeks.`,
  "Maternity season varies by region and species, but it commonly falls from late spring through mid to late summer. Local wildlife agencies or your wildlife technician can confirm exact timing. Technicians document emergence patterns to determine if pups are present before scheduling exclusions.":
    `Everywhere in Florida, it's April 16 to August 14. April 15 is the last day to exclude bats without a state permit, and exclusion is legal again from August 15 ([FWC](${FWC_SEASON})). If you live outside Florida, ask your state's wildlife agency.`,
  "No. Sealing an occupied roost during maternity season risks trapping pups and may violate state regulations. Professionals usually postpone permanent exclusion until pups are able to leave on their own or until a permitted exclusion window arrives.":
    `No. From April 16 to August 14 it's illegal in Florida to block bats from returning to their roost, and sealing them in can trap the pups. Without a state permit, the exclusion has to wait until August 15 ([FWC](${FWC_SEASON})).`,
  // Bat guano in the attic
  "Not always. Exclusion timing must account for local maternity seasons and wildlife protection laws. Your bat removal specialist should follow guidelines from wildlife authorities and organizations such as Bat Conservation International to avoid trapping young bats.":
    `No. In Florida it's illegal from April 16 to August 14 without a state permit, because pups that can't fly yet would be trapped inside. For most bats it's legal from August 15 to April 15 ([FWC](${FWC_SEASON})). ${BONNETED_BAT_SOURCED}`,
  // How bats enter homes
  "No. Sealing a roost while bats are present risks trapping animals inside and may violate wildlife laws during maternity season. Untrained attempts also increase exposure to guano and bites. Use a qualified professional who schedules exclusion and follows local regulations.":
    `No. Sealing a roost while bats are present can trap them inside, where they die. From April 16 to August 14, even one-way devices are illegal in Florida without a state permit ([FWC](${FWC_SEASON})). Untrained attempts also increase exposure to guano and bites. Use a qualified professional who schedules exclusion and follows local regulations.`,
  // Common bat entry points
  "No. Sealing a roost while bats are present risks trapping animals and may violate wildlife protections during maternity season. Untrained attempts also increase exposure to guano and the possibility of bites. Use a trained technician who monitors emergence and installs one-way exclusion devices when appropriate.":
    `No. Sealing a roost while bats are present can trap them inside, where they die. From April 16 to August 14, even one-way devices are illegal in Florida without a state permit ([FWC](${FWC_SEASON})). Untrained attempts also increase exposure to guano and the possibility of bites. Use a trained technician who monitors emergence and installs one-way exclusion devices when appropriate.`,
  // Bat colonies in the attic
  "DIY removal creates legal, safety, and health risks. Bats can carry rabies and their guano can host fungal spores that cause respiratory illness. Excluding a colony at the wrong season can be unlawful. Professional services follow local rules, use proper PPE, and provide sanitation and warranty coverage.":
    `DIY removal creates legal, safety, and health risks. Bats can carry rabies and their guano can host fungal spores that cause respiratory illness. Excluding a colony from April 16 to August 14 is illegal in Florida without a state permit ([FWC](${FWC_SEASON})). Professional services follow local rules, use proper PPE, and provide sanitation and warranty coverage.`,
  // Bat guano cleanup
  "Bats are protected in many regions during maternity season, which affects when exclusions can legally occur. That timing is a common reason homeowners delay cleanup; however, exclusion and documentation should still begin so cleanup is scheduled promptly once it is legal. Bat Conservation International and local wildlife agencies list seasonal restrictions and recommended exclusion windows. If you smell guano strongly inside the home or suspect HVAC spread, prioritize containment and an interim plan to limit exposure while waiting for permitted exclusion dates.":
    `In Florida, bats can't be excluded from April 16 to August 14 without a state permit ([FWC](${FWC_SEASON})). That timing is a common reason homeowners delay cleanup; however, inspection and documentation can begin right away, so exclusion and cleanup are scheduled promptly once they're legal. Bat Conservation International and local wildlife agencies list seasonal restrictions and recommended exclusion windows. If you smell guano strongly inside the home or suspect HVAC spread, prioritize containment and an interim plan to limit exposure while waiting for permitted exclusion dates.`,
  // Can wildlife come back
  "No. Some species, especially certain bats and migratory birds, are protected during maternity and nesting seasons and cannot be excluded until young have fledged. A wildlife professional will advise on local regulations and timing to keep you compliant.":
    `No. In Florida, bats can't be excluded from April 16 to August 14 without a state permit ([FWC](${FWC_SEASON})), and some migratory birds are protected during nesting season. A wildlife professional will advise on local regulations and timing to keep you compliant.`,
  // Exclusion or trapping
  "Trapping is required when animals are currently active inside the structure or when immediate safety or contamination concerns exist. For example, if raccoons are in an attic and tearing vents, technicians will perform targeted trapping to remove the animals, then follow up with exclusion work. Legal restrictions sometimes force trapping before exclusion: some bat and migratory bird species cannot be excluded during maternity seasons.":
    `Trapping is required when animals are currently active inside the structure or when immediate safety or contamination concerns exist. For example, if raccoons are in an attic and tearing vents, technicians will perform targeted trapping to remove the animals, then follow up with exclusion work. Bats are different: in Florida a colony can't be trapped and moved, only excluded ([FWC](${FWC_BUILDINGS})), and not from April 16 to August 14 without a state permit ([FWC](${FWC_SEASON})).`,
  "Many bat species, migratory birds, and some reptiles are protected and cannot be removed during maternity or breeding seasons. Local wildlife agencies regulate handling and relocation. A professional provider should know those rules and provide timing guidance so exclusions comply with law.":
    `In Florida, trapping and moving a bat colony is illegal all year ([FWC](${FWC_BUILDINGS})). Bats can only be excluded, and not from April 16 to August 14 without a state permit ([FWC](${FWC_SEASON})). Migratory birds and some reptiles are protected too, and cannot be removed during breeding seasons. Local wildlife agencies regulate handling and relocation. A professional provider should know those rules and provide timing guidance so exclusions comply with law.`,
  // Named two guides without a link to either
  "These examples matter because exclusion is as much a skill as a material cost. Teams that combine field experience, careful follow-up, and documentation produce better long-term results. If you want to see local job examples and what to expect during cleanup see our attic cleanup guide and our article comparing exclusion and trapping at Attic Wildlife Cleanup and Wildlife exclusion vs trapping.":
    "These examples matter because exclusion is as much a skill as a material cost. Teams that combine field experience, careful follow-up, and documentation produce better long-term results. To see what to expect during cleanup, read our [attic cleanup guide](/blog/attic-wildlife-cleanup-cost-in-florida-prices-tips/) and our article [comparing exclusion and trapping](/blog/wildlife-exclusion-vs-trapping-differences-for-homeowners/).",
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

/** Lines written as a button, but with no link → they get the link the other buttons have (RichText makes it a call link). */
export const BUTTONS: ReadonlySet<string> = new Set([
  "Request a Crawl Space Inspection",
  "Request Local Bat Removal",
  "Schedule an Exclusion Inspection",
  "Schedule an Inspection",
  "Schedule an Inspection Today",
  "Schedule Bat Inspection",
  "Schedule Bat Removal Inspection",
]);

/** Cards that led to the wrong animal's page: title → [wrong, right]. A card's photo follows its link. */
export const CARD_LINKS: Readonly<Record<string, readonly [wrong: string, right: string]>> = {
  "Rats in Walls and Crawl Spaces": ["/services/raccoon-removal/", "/services/rat-removal/"],
  "Raccoons in Attics": ["/services/rat-removal/", "/services/raccoon-removal/"],
};

type Block = { _type: "block"; style?: string; children: { text?: string }[]; markDefs?: unknown[] };

/** How a search description that was pasted into an article begins. */
const META_NOTE = "Meta description:";

/** The dates between which Florida allows bat exclusion, as the pages write them. */
const OPEN_SEASON = /\bAug(?:ust|\.)? 15 (?:to|and|through) April 15\b/;

const isBlock = (v: unknown): v is Block => !!v && typeof v === "object" && (v as Block)._type === "block" && Array.isArray((v as Block).children);
const textOf = (b: Block) => b.children.map((c) => c?.text ?? "").join("");
const isRemoved = (text: string) => REMOVED.has(text) || text.startsWith(META_NOTE);

function editBlock(b: Block): Block {
  const text = textOf(b);
  const now = Object.hasOwn(REWRITTEN, text) ? REWRITTEN[text] : BUTTONS.has(text) && !b.markDefs?.length ? `[${text}](/contact-us/)` : undefined;
  if (now) {
    const { children, markDefs } = p(now)[0] as Block;
    return { ...b, children, markDefs };
  }
  return PARAGRAPHS.has(text) ? { ...b, style: "normal" } : b;
}

/** A paragraph that gives the open season names the bat it doesn't cover, right after that sentence. */
function withBonnetedBat(b: Block): Block {
  const text = textOf(b);
  const season = OPEN_SEASON.exec(text);
  if (!season || /bonneted/i.test(text)) return b;
  const after = season.index + season[0].length;
  const stop = text.slice(after).search(/[.!?](\s|$)/);
  if (stop < 0) return b;
  let at = after + stop + 1; // where the sentence ends, counted from the start of each span in turn
  const children = b.children.map((c) => {
    const here = at;
    const length = c?.text?.length ?? 0;
    at -= length;
    return here > 0 && here <= length ? { ...c, text: `${c.text!.slice(0, here)} ${BONNETED_BAT}${c.text!.slice(here)}` } : c;
  });
  return { ...b, children };
}

function editCard<T extends object>(card: T): T {
  const { title, href } = card as { title?: unknown; href?: unknown };
  const link = typeof title === "string" && Object.hasOwn(CARD_LINKS, title) ? CARD_LINKS[title] : undefined;
  return link && href === link[0] ? { ...card, href: link[1] } : card;
}

/** `value` with the lists above applied to every text in it; anything else comes back as it is. */
export function withoutWriterNotes<T>(value: T): T {
  if (typeof value === "string") return REWORDED.reduce((t: string, [old, now]) => t.replaceAll(old, now), value) as T;
  if (Array.isArray(value)) return value.filter((x) => !isBlock(x) || !isRemoved(textOf(x))).map(withoutWriterNotes) as T;
  if (!value || typeof value !== "object") return value;
  const edited = isBlock(value) ? editBlock(value) : editCard(value);
  const out = Object.fromEntries(Object.entries(edited).map(([k, x]) => [k, withoutWriterNotes(x)]));
  return (isBlock(out) ? withBonnetedBat(out) : out) as T;
}
