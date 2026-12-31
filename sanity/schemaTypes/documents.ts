import { defineArrayMember, defineField, defineType } from "sanity";
import { sectionsField } from "./sections";

const groups = [
  { name: "content", title: "Content", default: true },
  { name: "seo", title: "SEO" },
];
const seoField = defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" });
/** The page's address on the site (with slashes, e.g. /about-us/). Lets TTR OS find the page. Filled in by scripts/backfill-paths.ts. */
const pathField = (description = "The page's address on the site, with slashes, e.g. /about-us/. Used by TTR OS to find the page. Do not change it.") =>
  defineField({ name: "path", title: "Page address", type: "string", group: "seo", description, validation: (r) => r.regex(/^\/(?:[a-z0-9-]+\/)*$/, { name: "address" }).warning("Start and end with a slash, e.g. /about-us/.") });
const heroField = defineField({ name: "hero", title: "Page header", type: "pageHero", group: "content" });
const designField = defineField({
  name: "design",
  title: "Design",
  type: "string",
  group: "content",
  description: "How the page is drawn, as on the old site.",
  options: { list: [{ title: "Old site (2019)", value: "classic" }, { title: "2025 template", value: "refresh" }, { title: "Bat-removal design", value: "new" }], layout: "radio" },
  initialValue: "classic",
});

/* ---------- Singletons ---------- */

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Business name", type: "string" }),
    defineField({ name: "phone", type: "string", description: "As shown, e.g. (844) 264-6254. The call links follow it." }),
    defineField({ name: "tollFree", title: "Vanity / toll-free number", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({
      name: "hours",
      type: "array",
      of: [defineArrayMember({ name: "hoursRow", type: "object", fields: [defineField({ name: "label", title: "Day(s)", type: "string" }), defineField({ name: "value", title: "Hours", type: "string" })], preview: { select: { title: "label", subtitle: "value" } } })],
      description: "e.g. Open / 24 hours a day, 7 days a week, or Monday – Friday / 8AM – 7PM",
    }),
    defineField({ name: "announcement", title: "Strip under the header", type: "string" }),
    defineField({ name: "serviceAreaText", title: "Service area line", type: "text", rows: 2 }),
    defineField({ name: "license", title: "License / permit line", type: "string", description: "Shown in the footer and contact details. Hidden while it says [PLACEHOLDER]." }),
    defineField({ name: "googleRating", title: "Google rating", type: "string" }),
    defineField({ name: "reviewCount", title: "Google review count", type: "string" }),
    defineField({ name: "reviewsUrl", title: "Reviews link", type: "url" }),
    defineField({ name: "mapEmbedUrl", title: "Google Maps embed URL", type: "url" }),
    defineField({
      name: "social",
      type: "array",
      of: [defineArrayMember({ name: "socialLink", type: "object", fields: [defineField({ name: "network", type: "string", options: { list: ["facebook", "x", "google", "instagram", "youtube", "yelp"] } }), defineField({ name: "href", title: "Link", type: "url" })], preview: { select: { title: "network", subtitle: "href" } } })],
    }),
    defineField({
      name: "countyLines",
      title: "Locations menu (phone line per county)",
      type: "array",
      of: [defineArrayMember({ name: "countyLine", type: "object", fields: [defineField({ name: "county", type: "string" }), defineField({ name: "phone", type: "string" }), defineField({ name: "href", title: "Page", type: "string" })], preview: { select: { title: "county", subtitle: "phone" } } })],
    }),
    defineField({ name: "headerCta", title: "Header button", type: "cta" }),
    defineField({
      name: "defaultCta",
      title: "Default call-to-action band",
      type: "object",
      description: "Used at the bottom of pages that have no band of their own.",
      fields: [defineField({ name: "heading", type: "string" }), defineField({ name: "highlight", title: "Words shown in blue", type: "string" }), defineField({ name: "text", type: "text", rows: 3 })],
    }),
    defineField({ name: "logo", type: "altImage", description: "Leave empty to use the built-in logo." }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

/** Every page singleton has the same shape: header, sections, SEO. */
const pageDoc = (name: string, title: string) =>
  defineType({
    name,
    title,
    type: "document",
    groups,
    fields: [designField, heroField, sectionsField, pathField(), seoField],
    preview: { prepare: () => ({ title }) },
  });

export const pageSingletons = [
  pageDoc("homePage", "Home"),
  pageDoc("servicesPage", "Services"),
  pageDoc("serviceAreaPage", "Service area"),
  pageDoc("aboutPage", "About us"),
  pageDoc("howWeWorkPage", "How we work"),
  pageDoc("contactPage", "Contact us"),
  pageDoc("blogPage", "Blog"),
  pageDoc("privacyPage", "Privacy policy"),
  pageDoc("termsPage", "Terms of service"),
  pageDoc("sitemapPage", "Sitemap"),
];

/* ---------- Collections ---------- */

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  groups,
  fields: [
    defineField({ name: "title", title: "Name", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", group: "content", description: "The page lives at /services/<this>/. Do not change it after launch.", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "group", type: "string", group: "content", options: { list: [{ title: "Wildlife removal", value: "removal" }, { title: "In the attic", value: "attic" }, { title: "Wildlife control", value: "control" }, { title: "Tampa services", value: "tampa" }] }, validation: (r) => r.required() }),
    defineField({ name: "animal", type: "string", group: "content" }),
    defineField({ name: "order", type: "number", group: "content" }),
    defineField({ name: "summary", title: "Card text", type: "text", rows: 2, group: "content" }),
    defineField({ name: "cardImage", title: "Card photo", type: "altImage", group: "content", description: "Leave empty to use the page header photo." }),
    defineField({ name: "cardVideo", title: "Card video", type: "file", group: "content", options: { accept: "video/mp4,video/webm" }, description: "Optional: a short silent clip of the animal (3 to 6 seconds, under 2 MB, a real video, never AI). It loops on the services tiles; the card photo shows until it plays." }),
    designField,
    heroField,
    sectionsField,
    pathField("The page's address on the site, e.g. /services/<url>/. Used by TTR OS to find the page. Do not change it."),
    seoField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "slug.current", media: "hero.image" } },
});

export const location = defineType({
  name: "location",
  title: "Service area",
  type: "document",
  groups,
  fields: [
    defineField({ name: "name", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({
      name: "path",
      title: "URL path",
      type: "slug",
      group: "content",
      description: "Without slashes. New pages: service-areas/<county>-county/<city>, e.g. service-areas/pasco-county/zephyrhills. Pages from the old site keep their old path here as an ID; the site maps it to the new URL (lib/location-urls.ts). Do not change it after launch.",
      validation: (r) => r.required().custom((v) => (v?.current && /^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(v.current) ? true : "Lowercase words separated by - and /")),
    }),
    defineField({ name: "kind", type: "string", group: "content", options: { list: [{ title: "Region", value: "region" }, { title: "County", value: "county" }, { title: "City", value: "city" }, { title: "Rat removal (city)", value: "rat" }] } }),
    defineField({ name: "county", type: "string", group: "content", description: "County name without the word County, e.g. Pinellas." }),
    defineField({ name: "order", type: "number", group: "content" }),
    defineField({ name: "summary", type: "text", rows: 2, group: "content" }),
    designField,
    heroField,
    sectionsField,
    defineField({ name: "urlPath", title: "Page address", type: "string", group: "seo", description: "The page's address on the site, with slashes, e.g. /service-areas/pasco-county/. Used by TTR OS to find the page (the URL path field above is the old ID). Do not change it." }),
    seoField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "path.current", media: "hero.image" } },
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  groups,
  fields: [
    defineField({ name: "title", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", group: "content", description: "The post lives at /blog/<this>/.", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "date", title: "Published", type: "datetime", group: "content" }),
    defineField({ name: "modified", title: "Updated", type: "datetime", group: "content" }),
    defineField({ name: "author", type: "string", group: "content" }),
    defineField({ name: "excerpt", type: "text", rows: 3, group: "content" }),
    defineField({ name: "image", title: "Featured image", type: "altImage", group: "content" }),
    defineField({ name: "body", type: "richText", group: "content" }),
    defineField({
      name: "faq",
      title: "FAQ (shown under the post, marked up for Google)",
      type: "array",
      group: "content",
      of: [defineArrayMember({ name: "postFaq", type: "object", fields: [defineField({ name: "question", type: "string" }), defineField({ name: "answer", type: "richText" })], preview: { select: { title: "question" } } })],
    }),
    pathField("The post's address on the site, e.g. /blog/<url>/. Used by TTR OS to find the page. Do not change it."),
    seoField,
  ],
  orderings: [{ title: "Newest", name: "date", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});

/**
 * A plain page at one address (e.g. /reviews/): title, address, text and optional sections. For pages that are not a
 * service, a service area or a post (those have their own types). One-segment addresses only; the built-in pages
 * (about-us, services, blog ...) keep their own documents.
 */
export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  groups,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", group: "content", description: "Shown as the page heading.", validation: (r) => r.required() }),
    defineField({
      name: "path",
      title: "Page address",
      type: "string",
      group: "content",
      description: "One segment with slashes, e.g. /reviews/. The page lives there. Do not change it after launch.",
      validation: (r) => r.required().regex(/^\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/, { name: "address" }).error("Use one segment with slashes, like /reviews/."),
    }),
    defineField({ name: "body", title: "Text", type: "richText", group: "content" }),
    sectionsField,
    seoField,
  ],
  preview: { select: { title: "title", subtitle: "path" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Review",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "quote", type: "text", rows: 5, validation: (r) => r.required() }),
    defineField({ name: "rating", type: "number", initialValue: 5, validation: (r) => r.min(1).max(5) }),
    defineField({ name: "source", type: "string", options: { list: ["Google", "Yelp", "Facebook"] } }),
    defineField({ name: "order", type: "number", description: "Lower numbers show first." }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "quote" } },
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "richText", validation: (r) => r.required() }),
    defineField({ name: "category", type: "string", description: "Where it was first used, e.g. Bat removal." }),
  ],
  preview: { select: { title: "question", subtitle: "category" } },
});

export const singletonNames = ["siteSettings", ...pageSingletons.map((p) => p.name)];
/**
 * Photo and word swaps for one page (TTR-6226 for Pro Wildlife; lib/photo-swaps.ts; the same document as Alpha's, Capital's and Diamond's): the photos the client replaced and the body words they changed from Edit your
 * website, on a page whose content is built into the code. Only those change; the page's headings, layout, SEO and JSON-LD never come from here. Written by
 * the editing bar (TTR OS); each page's document is seeded by TTR OS with the photos and words it shows today (seededAt), so nothing changes until the client edits.
 */
export const photoSwaps = defineType({
  name: "photoSwaps",
  title: "Photo swaps",
  type: "document",
  fields: [
    defineField({ name: "path", title: "Page address", type: "string", readOnly: true, validation: (r) => r.required() }),
    defineField({
      name: "swaps", title: "Photos", type: "array",
      of: [defineArrayMember({ type: "object", name: "photoSwap", fields: [
        defineField({ name: "from", title: "Built-in photo", type: "string", readOnly: true }),
        defineField({ name: "image", title: "Photo shown instead", type: "altImage" }),
      ], preview: { select: { title: "from", media: "image" } } })],
    }),
    defineField({
      // body words the client changed (lib/photo-swaps.ts): never a heading, title, question, answer, button, link or SEO field
      name: "textSwaps", title: "Words", type: "array",
      of: [defineArrayMember({ type: "object", name: "textSwap", fields: [
        defineField({ name: "from", title: "Built-in words", type: "text", readOnly: true }),
        defineField({ name: "text", title: "Words shown instead", type: "text", validation: (r) => r.max(4000) }),
      ], preview: { select: { title: "text", subtitle: "from" } } })],
    }),
    defineField({ name: "seededAt", title: "Seeded", type: "datetime", readOnly: true, hidden: true }),
  ],
  preview: { select: { title: "path" }, prepare: ({ title }) => ({ title: `Photo and word swaps: ${title}` }) },
});

export const documentTypes = [siteSettings, ...pageSingletons, service, location, post, page, testimonial, faq, photoSwaps];
