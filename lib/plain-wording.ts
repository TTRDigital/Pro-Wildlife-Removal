/**
 * The site says what we do with an animal and leaves out "humane" and claims like it ("without causing harm"). The word
 * stays in three places only: Florida's rule for putting an animal down, what a cited source says about glue boards, and
 * an organization's name.
 *
 * Sanity holds its own copy of the text and wins over the built-in content (lib/data), so relink (lib/content.ts)
 * passes every string through plainWording and every FAQ item through plainFaq. They swap exactly these old phrases,
 * so an editor's new wording in /cms is left as it is. Once the text in Sanity is changed too, this file can go.
 */
export const PLAIN_WORDING: readonly (readonly [old: string, plain: string])[] = [
  // Home
  ["We humanely remove animals from your attic", "We remove animals from your attic"],
  ["Humane, legal methods", "Follows state law"],
  ["to do humane removal with better customer service", "to offer better customer service"],
  ["Humane methods that follow Florida", "Methods that follow Florida"],
  ["to securely capture the animals without causing harm", "to securely capture the animals"],
  // Services, service areas and places
  ["With traps set to hold the animal without hurting it, then removal", "With traps that hold the animal, then removal"],
  ["we deliver humane, effective solutions", "we deliver effective solutions"],
  ["expert and humane wildlife removal", "expert wildlife removal"],
  ["Humane wildlife removal and wildlife exclusion for all nine", "Wildlife removal and wildlife exclusion for all nine"],
  [
    "Humane removal with mother and young kept together, plus every entry sealed, anywhere in Central Florida.",
    "We remove mother and young together and seal every opening they used, anywhere in Central Florida. Call",
  ],
  [
    "Humane removal with mother and young together and openings sealed, across Central Florida.",
    "We remove mother and young together and seal the openings, all across Central Florida. Call",
  ],
  ["We remove it humanely, young included,", "We remove it, young included,"],
  // Blog
  ["to dissuade opossums from approaching your property without causing harm to the opossums and other animals", "to dissuade opossums from approaching your property"],
  ["monitoring windows and humane exclusion", "monitoring windows and exclusion"],
  ["Professionals know local rules and humane handling.", "Professionals know the local rules."],
  ["local rules and humane handling requirements", "local rules and handling requirements"],
  ["exclude animals humanely, then", "exclude the animals, then"],
  ["exclude animals legally and humanely", "exclude animals legally"],
  ["separates inspection, humane removal,", "separates inspection, removal,"],
  ["the humane and legal removal options", "the legal removal options"],
  ["remove the animal humanely or coordinate", "remove the animal or coordinate"],
  ["Humane removal options and legal caveats", "Removal options and legal caveats"],
  ["That is why humane exclusion", "That is why exclusion"],
  ["For more on humane options and why", "For more on your options and why"],
  ["prevention and humane options", "prevention and removal options"],
  ["The more humane and effective approach", "The more effective approach"],
  ["a professional for humane removal and exclusion", "a professional for removal and exclusion"],
  ["keeping removal humane and legal", "keeping removal legal"],
  ["changes the legal and humane way professionals remove bats", "changes how professionals can legally remove bats"],
  ["Timing and humane exclusion matter.", "Timing and method matter."],
  ["remove animals humanely, eliminate", "remove the animals, eliminate"],
  ["Humane removal timed to biology:", "Removal timed to biology:"],
  ["can humanely remove occupants or install", "can remove the animals or install"],
  ["can be unlawful and inhumane and usually results", "can be unlawful and usually results"],
  ["can be unlawful and inhumane.", "can be unlawful."],
  ["Live trapping by a professional or exclusion panels are humane options.", "Live trapping by a professional and exclusion panels are two options."],
  ["For humane handling guidance see the", "For what to do about raccoons, see the"],
  ["covering inspection, humane removal,", "covering inspection, removal,"],
  ["First remove animals humanely while respecting local regulations.", "First remove the animals, following local regulations."],
  ["Professional removal includes humane extraction, cleanup,", "Professional removal includes getting the animals out, cleanup,"],
  ["and focus on humane extraction under Florida's release rules", "and follow Florida's release rules"],
  ["who follow local laws and humane practices", "who follow local laws"],
  ["mapping of activity, humane removal or trapping", "mapping of activity, removal or trapping"],
  ["regulations and humane handling rules", "regulations and handling rules"],
  ["Exclusion, humane removal, sanitation,", "Exclusion, removal, sanitation,"],
  ["Exclude and remove animals humanely:", "Exclude and remove animals:"],
  ["Legal and humane issues:", "Legal issues:"],
  ["professionals who follow legal, humane protocols", "professionals who follow the law"],
  ["Humane removal or one-way exclusion", "Removal or one-way exclusion"],
  ["inspection, humane eviction or trapping", "inspection, eviction or trapping"],
  ["For guidance on humane approaches, see", "For guidance on your options, see"],
  ["estimate and humane removal, contact", "estimate and removal, contact"],
  ["prevention, and humane removal options", "prevention, and removal options"],
  ["proposed as a humane alternative", "proposed as an alternative"],
  ["can be part of a humane plan", "can be part of the plan"],
  ["to avoid illegal or inhumane exclusions", "to avoid illegal exclusions"],
  ["remove animals humanely or by trained professionals", "have trained professionals remove the animals"],
  ["so exclusion and humane eviction are", "so exclusion and eviction are"],
  ["Humane exclusion, seal cavities", "Exclusion, seal cavities"],
  ["Prevention and humane exclusion:", "Prevention and exclusion:"],
  ["How do I humanely evict a flying squirrel from my attic?", "How do I get a flying squirrel out of my attic?"],
  ["Humane eviction typically", "Eviction typically"],
  ["Professionals know local regulations and humane practices.", "Professionals know the local regulations."],
  ["to get a humane exclusion plan", "to get an exclusion plan"],
  ["whether you need humane removal,", "whether you need removal,"],
  ["pairs prompt, humane removal with", "pairs prompt removal with"],
  ["legal compliance, humane handling, thorough", "legal compliance, thorough"],
  ["a humane, code-compliant plan", "a code-compliant plan"],
  ["seal entry points humanely", "seal entry points"],
  ["handled safely and humanely", "handled safely"],
  ["local regulations and humane practices", "local regulations"],
  [
    "Specialists use humane and effective methods tailored to the specific species, ensuring safe and ethical wildlife management.",
    "Specialists use effective methods tailored to the specific species.",
  ],
];

/** `text` with each old phrase above replaced; any other text comes back as it is. */
export function plainWording(text: string): string {
  return PLAIN_WORDING.reduce((t, [old, plain]) => t.replaceAll(old, plain), text);
}

/** The home page question about "humane" and its answer. */
export const PLAIN_FAQ = {
  question: { old: "Is your wildlife removal humane?", plain: "How do you remove the animals?" },
  answer: {
    old: "Yes. We use one-way doors that let animals leave and not come back, live traps that are checked at least every 24 hours as Florida law requires, and removal by hand. Mothers and young are kept together. We never use poison on bats, which is illegal in Florida.",
    plain: "It depends on the animal and on Florida's rules for it. Many are caught in traps and then removed from the property. Florida requires live traps to be checked at least every 24 hours. It doesn't allow trapping or poisoning bats, so a one-way door lets them leave and not come back.",
  },
} as const;

/**
 * An FAQ item with that question and answer replaced together. If either one has been edited in /cms, both stay as they
 * are, so the new question never stands over an old answer. Any other object comes back as it is.
 */
export function plainFaq<T extends object>(item: T): T {
  const { question, answer } = PLAIN_FAQ;
  if (!("question" in item && "answer" in item) || item.question !== question.old) return item;
  const text = JSON.stringify(item.answer);
  const old = JSON.stringify(answer.old);
  if (!text.includes(old)) return item;
  return { ...item, question: question.plain, answer: JSON.parse(text.replace(old, () => JSON.stringify(answer.plain))) };
}

/** Where the word stays (see the top of this file). */
const ALLOWED = /humanely (?:put down|kill(?:ed)?|euthanized)|humane euthanasia|glue (?:traps|boards) (?:aren't |not )?(?:in)?humane|Humane Society|humaneworld\.org/g;

/** Whether `text` says "humane" anywhere else. Checked by tests/plain-wording.test.ts and scripts/check-content.mjs. */
export const saysHumane = (text: string): boolean => /humane/i.test(text.replace(ALLOWED, ""));
