import type { Post } from "../../../types";
import { faq, h3, p, rich, table, ul } from "../pt.ts";
import { TRAP_RULES_2026, TRAP_RULES_SOURCE } from "../notes.ts";

/* Guide: Florida's wildlife trapping rules for homeowners. New slug (no existing post on the topic). */

const FAQS = "https://myfwc.com/conservation/you-conserve/wildlife/faqs-nuisance-wildlife/";
const RULES = "https://myfwc.com/wildlifehabitats/wildlife/trapping-rules/";

export const floridaTrappingRules: Post = {
  slug: "florida-wildlife-trapping-rules",
  title: "Florida's Wildlife Trapping Rules for Homeowners",
  excerpt:
    "Florida lets property owners set one regular-size cage trap for most nuisance wildlife without a permit, but it must be checked every 24 hours, release is limited to the same property or 40+ acres in the same county, and some animals can't be trapped at all.",
  date: "2026-10-26T00:00:00+00:00",
  modified: "2026-10-26T00:00:00+00:00",
  author: "Josh Holmberg",
  body: rich(
    p(
      "**The short answer:** Florida property owners can set one regular-size cage trap for most nuisance wildlife without an FWC permit. Check it at least every 24 hours. Native animals can only be released on the same property or on 40+ contiguous acres in the same county with written permission. Non-natives can't be released, bat colonies can only be excluded, and new rules start December 31, 2026.",
    ),
    h3("When an animal counts as a nuisance"),
    p(`FWC defines nuisance wildlife as an animal that causes, or is about to cause, property damage, threatens public safety, or causes an annoyance in, under or on a building. That's the trigger for the rules below ([FWC](${FAQS})).`),
    h3("Who can trap"),
    ul(
      "**Property owners** can take nuisance wildlife on their own property, or authorize someone else to.",
      "**Trappers** working for you must have the property owner's consent.",
      "**No FWC permit** is needed for one regular-size cage trap for nuisance wildlife on your own property. More traps, other kinds and some species can need one.",
    ),
    h3("The rules at a glance"),
    table(
      ["Rule", "What it says"],
      ["Methods", "Live cage traps, or firearms during daylight where they're allowed. You can set one regular-size cage trap on your own property without an FWC permit. From December 31, 2026, more than one, or most other kinds of trap, needs FWC's free permit and training, so leave snares and steel traps to permitted trappers. The trapping rules don't cover household rats and mice. Shooting certain animals at night, for crop or livestock damage, needs a Gun and Light at Night Permit and a hunting license."],
      ["Checks", "Every trap and snare inspected at least once every 24 hours."],
      ["After capture", "When you check the trap, release a native animal on the spot or have it put down. Non-native wildlife can't be released, so have it put down. Let a cat or another pet go. If you take an animal off the property, the limit is 12 hours from the trap check (24 before December 31, 2026)."],
      ["Release: native animals", "On the property where it was caught, or on 40+ contiguous acres in the same county with the landowner's written permission. Never on public or private land without written permission."],
      ["Release: non-native animals", "Not allowed. Non-native wildlife can only be moved to be euthanized."],
      ["Non-target animals", "Released immediately at the capture site."],
      ["Bobcats", "Euthanizing a live-caught bobcat is prohibited; it must be released."],
    ),
    h3("New rules from December 31, 2026"),
    p(TRAP_RULES_2026),
    p(`FWC's trapping rules page also says the time to release or put down an animal taken off site drops from 24 hours to 12 ([FWC](${RULES})).`),
    h3("Animals you can't trap"),
    ul(
      "**Bats.** FWC says capturing and relocating bats is illegal, and so are poison and fumigants. Colonies leave a building only by exclusion, from August 15 to April 15. Before you let a single bat out of the living space, call your county health department: if it may have touched a person or pet, or was in a room with someone asleep, a child alone or anyone who can't say what happened, it may need a rabies test. If they say it can go, FWC allows that at any time of year. See [bat removal](/services/bat-removal/).",
      "**Protected species.** FWC notes many species can't be taken as nuisance wildlife. The eastern indigo snake is federally threatened, and the Big Cypress fox squirrel can't be trapped without a permit.",
      "**Alligators.** Nuisance alligators go to FWC's hotline, 866-FWC-GATOR (866-392-4286), not a backyard trap.",
      "**Bears.** Report bear conflicts to your FWC regional office.",
    ),
    h3("Animal by animal"),
    p("Each animal has its own page with the details: [raccoon removal](/services/raccoon-removal/), [opossum removal](/services/opossum-removal/), [squirrel removal](/services/squirrel-removal/), [armadillo removal](/services/armadillo-removal/) and [rat removal](/services/rat-removal/)."),
    table(
      ["Animal", "Native?", "What the rules mean"],
      ["Raccoon", "Yes", "Release on site or on 40+ acres in the same county with permission; UF/IFAS recommends euthanasia over relocation"],
      ["Opossum", "Yes", "Release on site or on 40+ acres in the same county with permission, or humane euthanasia"],
      ["Gray and flying squirrels", "Yes", "Can be taken as nuisance animals with cage traps"],
      ["Armadillo", "Treated as native", "Release on site or on 40+ acres in the same county with permission; FWC calls relocation seldom biologically sound"],
      ["Roof and Norway rats", "No", "Can't be released anywhere"],
      ["Bats", "Yes", "Exclusion only. For a single bat in the living space, call the county health department before you let it out: it may need a rabies test"],
    ),
    h3("Getting written permission for a release site"),
    p("If you plan to release a native animal anywhere but where you caught it, Florida requires the landowner's written permission, and the land must be at least 40 contiguous acres in the same county. Before you trap, get that permission in writing from the owner, keep it with you, and make sure you know the county line. Public land needs written permission from whoever manages it."),
    h3("Firearms and night hunting"),
    p("FWC allows nuisance wildlife to be taken with firearms during daylight where firearms are allowed, but check local rules first. UF/IFAS warns never to fire a gun inside city limits or in residential areas. Taking some animals at night, including raccoons and opossums causing crop or livestock damage, needs a Gun and Light at Night Permit and a hunting license."),
    h3("What about glue traps and poison?"),
    p("For rodents, UF/IFAS Extension calls glue traps inhumane and a hazard to other wildlife, and the CDC warns glue and live traps can scare rodents into urinating. Rodenticides are a last resort, in tamper-resistant bait stations away from children and pets. Poison is never allowed on bats."),
    h3("Trapping legally, step by step"),
    ul(
      "**1. Make sure it's a nuisance** under FWC's definition, and that the species can be trapped.",
      "**2. Decide the outcome first:** release on site, release on permitted land, or humane euthanasia.",
      "**3. Use a legal trap,** set where you can check it.",
      "**4. Check it at least every 24 hours,** and let any other animal go on the spot.",
      "**5. Act within the deadline:** when you check the trap, release a native animal on the spot or have it put down (non-native wildlife can't be released, but let a cat or another pet go), or do it within 12 hours of that check if you take it off your property (24 before December 31, 2026). If you know that something is in the trap, go within 12 hours. Never touch the animal, and keep children and pets away from the trap. If it has bitten or scratched a person or pet, leave it in the trap and call your county health department before you do anything with it. Wash the wound with soap and running water for 15 minutes and see a doctor right away, or a veterinarian for a pet.",
      "**6. Fix the reason it came:** seal the entry and remove food and shelter.",
    ),
    h3("Should you trap it yourself?"),
    p("Trapping is legal, but it's the easy half. You still have to check the trap every day, deal with what you catch within the deadline, and close the hole the animal used, or the next one moves in. Many homeowners call a professional for exactly those reasons. See [raccoon trapping](/blog/raccoon-trapping-florida/) for a worked example, or call (844) 264-6254. Our county pages, such as [Pasco](/service-areas/pasco-county/) and [Pinellas](/service-areas/pinellas-county/), list the local agencies to call."),
  ),
  faq: [
    faq("Do I need a permit to trap a raccoon on my property in Florida?", "Not for one regular-size cage trap on your own property. From December 31, 2026, more than one needs FWC's free permit and training."),
    faq("Can I drive a trapped animal to a park and let it go?", "No. Release on public or private land without written permission isn't allowed, and only land of 40 or more contiguous acres in the same county qualifies."),
    faq("What happens if I catch the wrong animal?", "Release it right away at the spot where you caught it. If it's a bobcat, it must be released."),
  ],
  seo: {
    title: "Florida Wildlife Trapping Rules 2026 | Pro Wildlife Removal",
    description:
      "Florida's nuisance wildlife trapping rules in plain words: who can trap, trap checks, where animals can be released, and rules starting December 31, 2026.",
  },
  sources: [
    { title: "FWC: FAQs, nuisance wildlife (definition; property owners may take nuisance wildlife; no FWC notice for most; owner consent; methods; steel trap permit; Gun and Light at Night Permit; 24-hour checks; release rules; non-native no release; bobcats; non-targets)", url: FAQS },
    TRAP_RULES_SOURCE,
    { title: "FWC: Bats in buildings (capture and relocation illegal; poison and fumigants illegal)", url: "https://myfwc.com/conservation/you-conserve/wildlife/bats/bats-in-buildings/" },
    { title: "FWC news release, April 6, 2026 (bat exclusion Aug 15 to April 15)", url: "https://myfwc.com/news/all-news/bat-maternity-0426/" },
    { title: "FWC: Eastern indigo snake (federally threatened)", url: "https://myfwc.com/wildlifehabitats/profiles/reptiles/snakes/eastern-indigo-snake/" },
    { title: "FWC: Living with Squirrels (gray and flying squirrels as nuisance; cage traps; Big Cypress fox squirrel permit)", url: "https://myfwc.com/media/tydhegay/livingwithsquirrels.pdf" },
    { title: "FWC: Statewide Nuisance Alligator Program (866-FWC-GATOR)", url: "https://myfwc.com/wildlifehabitats/wildlife/alligator/snap/" },
    { title: "FWC: Living with bears (report conflicts to the regional office)", url: "https://myfwc.com/wildlifehabitats/wildlife/bear/living/" },
    { title: "UF/IFAS EDIS WEC-34 (UW033): euthanasia recommended over relocation for raccoons", url: "https://ask.ifas.ufl.edu/publication/UW033" },
    { title: "FWC and UF/IFAS: A guide to living with bats (a single bat in the living space can be removed any time of year)", url: "https://myfwc.com/media/nu2fvsvj/livingwithbats.pdf" },
    { title: "FWC: Armadillo profile (relocation seldom biologically sound) and Living with Armadillos (naturalized native)", url: "https://myfwc.com/wildlifehabitats/profiles/mammals/land/armadillo/" },
    { title: "UF/IFAS EDIS WEC-34 (UW033): never discharge a firearm inside city limits or in residential areas", url: "https://ask.ifas.ufl.edu/publication/UW033" },
    { title: "UF/IFAS Extension Sarasota County: glue traps inhumane; rodenticides last resort in tamper-resistant stations", url: "https://blogs.ifas.ufl.edu/sarasotaco/2026/08/12/wondering-about-wildlife-rodents/" },
    { title: "CDC: How to trap up (glue and live traps can make rodents urinate)", url: "https://www.cdc.gov/healthy-pets/rodent-control/trap-up.html" },
  ],
  clientQuestions: ["Link Josh Holmberg's author page (Ali is building it) from the guides."],
};
