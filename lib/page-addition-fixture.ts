import type { PageAdditionDoc } from "./page-addition";

/*
 * Test additions for the preview-only page app/(site)/addition-preview (TTR-4331). They live only here: nothing is
 * in Sanity, and the page answers 404 on the production site. They show an addition rendered inside the site's own
 * service page template.
 */

/** The page the test additions are shown on. */
export const FIXTURE_PATH = "/services/raccoon-removal/";
export const FIXTURE_SLUG = "raccoon-removal";

export const fixtureAddition: PageAdditionDoc = {
  _id: "fixture.pageAddition.raccoon-removal",
  path: FIXTURE_PATH,
  h1: "Raccoon Removal in Tampa Bay and Central Florida",
  firstSentence: { from: "We get the raccoons out, babies included", to: "We remove the raccoons humanely, babies included" },
  sections: [
    {
      _key: "signs",
      heading: "Signs You Have Raccoons in the Attic",
      body: [
        {
          _type: "block",
          _key: "signs-p",
          style: "normal",
          markDefs: [],
          children: [{ _type: "span", _key: "signs-ps", text: "Raccoons are loud and strong, so they leave clear signs. Call us when you notice any of these:", marks: [] }],
        },
      ],
      bullets: ["Heavy thumping or walking sounds at night", "A torn soffit, vent or roof edge", "Droppings or a strong smell near the attic"],
    },
    {
      _key: "steps",
      heading: "How We Handle a Raccoon Job",
      cards: [
        { _key: "c1", title: "Inspection", text: "We find every way in and check for babies." },
        { _key: "c2", title: "Removal", text: "We remove the raccoons humanely and keep the family together." },
        { _key: "c3", title: "Repair", text: "We seal the entry points so they cannot come back.", href: "/services/" },
      ],
    },
  ],
};

/** An addition with nothing approved in it: every field empty. It must show nothing. */
export const emptyAddition: PageAdditionDoc = {
  _id: "fixture.pageAddition.empty",
  path: FIXTURE_PATH,
  h1: "",
  intro: [],
  firstSentence: { from: "", to: "" },
  leadSentence: " ",
  sections: [{ _key: "x", heading: "", bullets: [] }],
};

/** A town page (TTR-5655): the bat removal page for Tampa, with the fields TTR OS writes (h1, a lead sentence, sections). */
export const TOWN_SERVICE = "bat-removal";
export const TOWN_PLACE = "tampa-fl";
export const TOWN_PATH = `/services/${TOWN_SERVICE}/${TOWN_PLACE}/`;

export const townAddition: PageAdditionDoc = {
  _id: "fixture.pageAddition.bat-removal-tampa",
  path: TOWN_PATH,
  h1: "Bat Removal in Tampa, FL",
  leadSentence: "Pro Wildlife Removal gets bats out of Tampa homes and seals them out for good.",
  sections: [
    {
      _key: "season",
      heading: "Bat Season in Tampa",
      body: [
        {
          _type: "block",
          _key: "season-p",
          style: "normal",
          markDefs: [],
          children: [{ _type: "span", _key: "season-ps", text: "Florida protects bats while they raise their pups, from April 15 to August 15. We plan every Tampa job around it:", marks: [] }],
        },
      ],
      bullets: ["An inspection any time of year", "One-way doors only outside the pup season", "Every gap sealed once the bats are out"],
    },
  ],
};
