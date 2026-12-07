// Checks for the TTR OS content page layout (TTR-3659), on the local fixtures in scripts/fixtures/content-pages.json.
// usage: npm run check:content-page   (node --experimental-strip-types --no-warnings scripts/check-content-page.ts)
// Exits 1 on any failed check. Nothing here reads or writes Sanity.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TTR_DESIGN, contentLayout, hasFaqSchema, isEngineId, plainText, relatedServices, withBodyPhotos } from "../lib/content-page.ts";
import type { Rich } from "../lib/types.ts";

const fixtures = JSON.parse(readFileSync(fileURLToPath(new URL("./fixtures/content-pages.json", import.meta.url)), "utf8")).pages as { _id: string; title: string; body: Rich; seo: { schema?: string } }[];
const [rodent, commercial, plain] = fixtures;

let failed = 0;
const check = (name: string, ok: boolean, detail = "") => {
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${!ok && detail ? `: ${detail}` : ""}`);
};
const blk = (k: string, style: string, text: string) => ({ _type: "block", _key: k, style, markDefs: [], children: [{ _type: "span", _key: `${k}s`, marks: [], text }] });
const words = (body: Rich) => plainText(body);

// Which pages get the layout
check("engine id", isEngineId(rodent._id));
check("engine draft id", isEngineId(commercial._id) && commercial._id.startsWith("drafts."));
check("hand-made page keeps its layout", !isEngineId(plain._id) && !isEngineId(undefined) && !isEngineId("page-ttr-seo-x"));

// Split at each h2, FAQ from the questions h2
const r = contentLayout(rodent.body);
check("rodent: opening text before the first h2", r.intro.length > 0);
check("rodent: one band per h2 besides the FAQ", r.parts.length === 6, String(r.parts.length));
check("rodent: FAQ with 6 questions", r.faq?.items.length === 6, String(r.faq?.items.length));
check("rodent: FAQ heading is the writer's", r.faq?.heading === "Frequently asked questions");
check("rodent: every answer has text", !!r.faq?.items.every((f) => f.answer.length > 0));
check("rodent: FAQ stays last", r.faqAt === 6);
check("rodent: guide lists every h2", r.guide.length === 7);
check("rodent: lists stay inside their band", r.parts.some((p) => p.body.some((b) => (b as { listItem?: string }).listItem === "bullet")));
const rebuilt = [...r.intro, ...r.parts.flatMap((p) => [blk("h", "h2", p.heading), ...p.body]), ...(r.faq ? [blk("h", "h2", r.faq.heading), ...r.faq.intro, ...r.faq.items.flatMap((f) => [blk("q", "h3", f.question), ...f.answer])] : [])];
check("rodent: no words lost or changed", words(rebuilt as Rich) === words(rodent.body));

const c = contentLayout(commercial.body);
check("commercial: bands and FAQ", c.parts.length === 8 && c.faq?.items.length === 5, `${c.parts.length} / ${c.faq?.items.length}`);

// Edge cases
const noAnswers = contentLayout([blk("a", "h2", "Common questions"), blk("b", "h3", "Is this one?"), blk("c", "h2", "Next")] as Rich);
check("a question with no answer is not an FAQ", noAnswers.faq === null && noAnswers.parts.length === 2);
const noH3 = contentLayout([blk("a", "h2", "Questions to ask a company"), blk("b", "normal", "Text.")] as Rich);
check("a questions h2 without h3 stays a band", noH3.faq === null && noH3.parts.length === 1);
const twice = contentLayout([blk("a", "h2", "Signs"), blk("b", "normal", "x"), blk("c", "h2", "Signs"), blk("d", "normal", "y")] as Rich);
check("repeated headings get their own anchors", twice.guide.map((g) => g.id).join() === "signs,signs-2");
const mid = contentLayout([blk("a", "h2", "One"), blk("b", "normal", "x"), blk("c", "h2", "FAQ"), blk("d", "h3", "Q?"), blk("e", "normal", "A."), blk("f", "h2", "Two"), blk("g", "normal", "y")] as Rich);
check("an FAQ in the middle stays in the middle", mid.faqAt === 1 && mid.parts.length === 2);
check("no text, no bands", contentLayout(undefined).parts.length === 0 && contentLayout([]).faq === null);

// FAQPage data printed once
check("schema with FAQPage in @graph", hasFaqSchema(rodent.seo.schema));
check("no schema", !hasFaqSchema(commercial.seo.schema) && !hasFaqSchema(undefined));
check("FAQPage alone and in a list", hasFaqSchema('{"@type":"FAQPage"}') && hasFaqSchema('[{"@type":"Article"},{"@type":["FAQPage"]}]'));
check("Article only, or not JSON", !hasFaqSchema('{"@type":"Article"}') && !hasFaqSchema("not json"));

// Related services, closest match first
const services = [
  { slug: "bat-removal", title: "Bat Removal", group: "removal", animal: "bat", order: 1 },
  { slug: "rat-removal", title: "Rat Removal", group: "removal", animal: "rat", order: 2 },
  { slug: "raccoon-removal", title: "Raccoon Removal", group: "removal", animal: "raccoon", order: 3 },
  { slug: "squirrel-removal", title: "Squirrel Removal", group: "removal", animal: "squirrel", order: 4 },
  { slug: "dead-animal-removal", title: "Dead Animal Removal", group: "removal", animal: "dead-animal", order: 9 },
  { slug: "rats-in-attic", title: "Rats in the Attic", group: "attic", animal: "rat", order: 10 },
];
const tests = { bat: /\bbats?\b|guano/, rat: /\brats?\b|rodent|\bmice\b|\bmouse\b/, raccoon: /raccoon/, squirrel: /squirrel/, "dead-animal": /\bdead (animals?|rats?)\b/ };
const slugs = (page: { title: string; body: Rich }) => relatedServices(services, { title: page.title, text: plainText(page.body) }, tests).map((s) => s.slug);
const rs = slugs(rodent);
check("rodent page: rat removal first", rs[0] === "rat-removal", rs.join());
check("rodent page: attic page next (the text is about attics)", rs[1] === "rats-in-attic", rs.join());
check("three cards", rs.length === 3);
const attic = slugs({ title: "Rats in the attic: what to do", body: [blk("a", "normal", "Rats in the attic.")] as Rich });
check("attic title: attic page first", attic[0] === "rats-in-attic", attic.join());
const none = slugs({ title: "Commercial wildlife control", body: [blk("a", "normal", "Nothing named.")] as Rich });
check("no animal named: the main removal services in the site's order", none.join() === "bat-removal,rat-removal,raccoon-removal", none.join());
const noAttic = slugs({ title: "Rat droppings", body: [blk("a", "normal", "Rats leave droppings.")] as Rich });
check("no attic in the text: no attic page", !noAttic.includes("rats-in-attic"), noAttic.join());

// Engine photos in the body
const withPhoto = withBodyPhotos([blk("a", "normal", "x"), { _type: "image", _key: "ttrimg0" }, { _type: "image", _key: "gone" }] as unknown as Rich, [{ _key: "ttrimg0", src: "https://cdn.sanity.io/images/p/d/x.jpg", alt: "A rat at an entry point" }]);
check("body photo becomes the site's photo block", (withPhoto[1] as { _type: string; image: { alt: string } })._type === "altImage" && (withPhoto[1] as { image: { alt: string } }).image.alt === "A rat at an entry point");
check("a photo that did not resolve is left out", withPhoto.length === 2);

// The design mark (data-ttr-design) is printed by the TTR OS template only, never by another page or the shared layout.
const root = fileURLToPath(new URL("..", import.meta.url));
const marked = execSync(`grep -rlE "data-ttr-design|TTR_DESIGN" app components lib || true`, { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean).sort();
check("design mark only in the TTR OS template", marked.join() === "components/sections/ContentPageView.tsx,lib/content-page.ts", marked.join());
check("design mark value", TTR_DESIGN === "prowildlife-v1");

console.log(failed ? `\n${failed} check(s) failed` : "\nall checks passed");
process.exit(failed ? 1 : 0);
