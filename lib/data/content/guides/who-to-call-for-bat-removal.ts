import { images } from "../../images.ts";
import type { Post } from "../../../types";
import { faq, h3, p, rich, table, ul } from "../pt.ts";

/* Guide, refreshed at its existing URL (Ben, Oct 26). Queries: "bat in my house who do i call", "bat in house who to call". Answer first, by situation; no sales claims. */
const FWC_BATS = "https://myfwc.com/conservation/you-conserve/wildlife/bats/bats-in-buildings/";
const CDC = "https://www.cdc.gov/rabies/prevention/bats.html";
const FWC_INJ = "https://myfwc.com/conservation/you-conserve/wildlife/injured-orphaned/";

export const whoToCallForBatRemoval: Post = {
  slug: "who-to-call-for-bat-removal",
  title: "Bat in the House? Who to Call in Florida, Situation by Situation",
  excerpt:
    "Who you call about a bat depends on what happened: one bat flying around, a bat that may have touched someone, a hurt bat, or a colony in the attic. Here's who handles each in Florida.",
  date: "2023-12-13T23:21:04+00:00",
  modified: "2026-10-26T00:00:00+00:00",
  author: "Josh Holmberg",
  image: images.batRemovalBlogImage,
  body: rich(
    p(
      "**The short answer:** it depends. One bat flying in a room can usually be let out a window, but the CDC says to call your county health department first. A hurt bat that touched no person or pet goes to a wildlife rehabilitator, and a colony in the attic has to be removed by exclusion, which a wildlife removal company can do: (844) 264-6254.",
    ),
    h3("Who to call, by situation"),
    table(
      ["What happened", "Who to call", "Source"],
      ["One bat flying in the house: it touched no person or pet, and everyone in the room was awake and sure of that", "Your county health department first, the CDC says. If they agree, let it out (steps below)", "FWC"],
      ["A bat bit, scratched or may have touched a person or pet, or was in a room with someone asleep, a child alone or anyone who can't say what happened", "Your county health department right away, and a doctor for any bite, scratch or touch. Don't let the bat go", "CDC"],
      ["A bat on the ground outside, hurt or sick, that touched no person or pet", "A wildlife rehabilitator on FWC's county list, or an FWC regional office", "FWC"],
      ["Bats living in the attic, walls or under roof tiles", "A wildlife removal company or your FWC regional office, for an exclusion within FWC's rules", "FWC"],
    ),
    h3("One bat in the room"),
    p(
      `FWC says a single bat inside can be removed at any time of year, and that one bat doesn't mean a colony is moving in ([FWC](${FWC_BATS})). The CDC says to talk with a public health expert before you let the bat go. So shut it in the room with the windows closed, and call your county health department. If they say it can go, these are FWC's steps:`,
    ),
    ul(
      "Stay calm. A flying bat is looking for a way out, not attacking.",
      "Turn on the lights, close the doors to other rooms, and open the room's outside doors and windows.",
      "Don't chase it. It usually flies out within a few minutes.",
      "If it lands, cover it with a container while wearing heavy leather gloves or using a thick towel, slide cardboard behind it, and let it go outside.",
    ),
    p("FWC is clear: never handle a bat with bare hands, because it may bite to protect itself."),
    h3("If anyone may have touched it"),
    p(
      `The CDC says bat bites can be tiny enough that you don't know you were bitten. If you think there was contact, or the bat was in a room with someone asleep, a child alone or anyone who can't say what happened, talk to your health department, and don't release the bat until you've spoken with a public health expert, because it may need rabies testing ([CDC](${CDC})). If someone was bitten or scratched, wash the wound with soap and running water for 15 minutes and get medical help right away.`,
    ),
    h3("A hurt or grounded bat"),
    p(
      `FWC asks people to note where the animal is and contact a wildlife rehabilitator, or the nearest FWC regional office if no rehabilitator can be reached. It keeps a list of permitted rehabilitators by county, and it's against Florida law to keep injured wildlife longer than it takes to get it to one ([FWC](${FWC_INJ})).`,
    ),
    h3("A colony in the house"),
    p(
      `Bats roosting in an attic, soffit or tile roof have to be excluded: one-way devices let them leave, and the openings are closed after. FWC allows exclusion only from August 15 to April 15, with devices up for at least four nights when lows are forecast at 50°F or warmer, and it doesn't allow poison, fumigants, or catching and relocating bats ([FWC](${FWC_BATS})). Our [Florida bat laws](/blog/florida-bat-laws-homeowner-guide/) and [bat maternity season](/blog/bat-maternity-season-guide/) guides explain the timing, and [bats under barrel tile roofs](/blog/bats-in-barrel-tile-roof-florida/) covers tile homes.`,
    ),
    p("See [bat removal](/services/bat-removal/) and [bats in the attic](/services/bats-in-attic/), or call (844) 264-6254."),
  ),
  faq: [
    faq(
      "There's a bat in my house. Who do I call?",
      "Your county health department. The CDC says to talk with a public health expert before you let a bat go, because a bite can be too small to notice. Shut it in the room with the windows closed while you call. Tell them if it may have touched a person or pet, or was in a room with someone asleep, a child alone or anyone who can't say what happened. If they say it can go, open a window so it can leave, as FWC describes. If the health department is closed, leave the bat shut in and call animal control, or call again when it opens. If it bit, scratched or touched someone, don't wait for a call back: wash the spot with soap and running water for 15 minutes and see a doctor right away.",
    ),
    faq(
      "Does animal control remove bats?",
      "It varies by county. The CDC says that if you find a bat in your home, you can contact animal control or your health department to safely capture it for rabies testing.",
    ),
    faq(
      "Can bats in my attic be removed in summer?",
      "No. FWC says exclusion is illegal during maternity season, April 16 to August 14; it's allowed from August 15 to April 15.",
    ),
    faq(
      "Is one bat in the house a sign of a colony?",
      "Not usually. FWC says a single bat indoors doesn't suggest a colony is likely, though FWC lists sounds, piles of droppings and rub stains around holes as signs of a colony.",
    ),
  ],
  seo: {
    title: "Bat in the House? Who to Call in Florida",
    description:
      "Bat in the house? Who to call in Florida: letting one bat out, when to call the health department, hurt bats and rehabbers, and colonies needing exclusion.",
  },
  sources: [
    { title: "FWC: Bats in buildings (a single bat can be removed any time of year; steps to let it out; never handle bare-handed; maternity season April 16 to August 14; exclusion August 15 to April 15; four nights; 50°F; no poison, fumigants or relocation; colony signs: sounds, guano piles, rub stains)", url: FWC_BATS },
    { title: "CDC: Preventing rabies from bats (bites can be tiny; talk to your health department; if you find a bat in your home, contact animal control or the health department to capture it for testing; don't release the bat until you talk with a public health expert; wash wounds, get medical help)", url: CDC },
    { title: "FWC: Injured or orphaned wildlife (contact a wildlife rehabilitator or FWC regional office; county list of permitted rehabilitators; keeping injured wildlife beyond transport is illegal)", url: FWC_INJ },
  ],
  clientQuestions: [],
};
