import "server-only";
import { cache } from "react";
import { sanityFetch } from "@/lib/sanity/fetch";
import { merge } from "@/lib/merge";
import { hidePlaceholders } from "@/lib/placeholders";
import { fallbackSettings } from "@/lib/data/site";
import { fallbackPages, type PageKey } from "@/lib/data/pages";
import { fallbackServices } from "@/lib/data/services";
import { movedServices } from "@/lib/service-urls";
import { areaPath, foldedAreas, relinkAreas } from "@/lib/location-urls";
import { fallbackLocations } from "@/lib/data/locations";
import { fallbackPosts } from "@/lib/data/posts";
import { existingPlacePages, fallbackServicePlaces } from "@/lib/data/service-places";
import { fallbackTestimonials } from "@/lib/data/testimonials";
import { isEngineId, withBodyPhotos } from "@/lib/content-page";
import { PAGE_ADDITION_QUERY, type PageAdditionDoc } from "@/lib/page-addition";
import { applySwaps, swapsFromCms, NO_SWAPS, type Swaps } from "@/lib/photo-swaps";
import type { Img, Location, PageContent, PlacePage, Post, Rich, Service, ServicePlace, SiteSettings, Testimonial } from "@/lib/types";

/* ==========================================================================
   Content layer
   Every page reads through these functions at build time. Sanity values win
   when present; anything missing falls back to lib/data, so the site works
   before the CMS is filled in and an empty field never breaks a page.
   ========================================================================== */

/* ---------- GROQ fragments ---------- */

const IMG = `{ "src": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "name": asset->originalFilename }`;
/** Portable Text with images resolved to { src, alt }. */
const RICH = `[]{ _type == "altImage" => { "_type": "altImage", _key, caption, "image": ${IMG} }, _type != "altImage" => @ }`;
const SEO = `seo{ title, description, noIndex, schema, "image": ogImage${IMG} }`;
/** Look of a section on the old designs (colours, background photo). */
const STYLE = `style{ ..., "image": image${IMG} }`;
const HERO = `hero{ eyebrow, heading, highlight, "text": text${RICH}, "image": image${IMG}, badges, ctas[]{ label, href, style }, rotator, rotatorSuffix, "style": ${STYLE} }`;
const SECTIONS = `sections[]{
  ...,
  "image": image${IMG},
  "style": ${STYLE},
  "intro": intro${RICH},
  "body": body${RICH},
  "outro": outro${RICH},
  "text": text${RICH},
  cards[]{ ..., "image": image${IMG}, "text": text${RICH} },
  "items": select(_type == "faqSection" => items[]->{ question, "answer": answer${RICH} }, items)
}`;
const PAGE = `design, ${HERO}, ${SECTIONS}, ${SEO}`;

/* ---------- Settings & reviews ---------- */

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const cms = await sanityFetch<Partial<SiteSettings>>(
    `*[_id == "siteSettings"][0]{ name, phone, tollFree, email, hours[]{ label, value }, announcement, serviceAreaText, license, googleRating, reviewCount, reviewsUrl, mapEmbedUrl,
      social[]{ network, href }, countyLines[]{ county, phone, href }, headerCta{ label, href }, defaultCta{ heading, highlight, text }, "logo": logo${IMG} }`,
    {},
    ["siteSettings"],
  );
  const s = merge(fallbackSettings, cms);
  // Phone only (Kia, Dec 15, 2026): no email address anywhere on the site, whatever the CMS holds, until the customer-service forwarding works (TTR-4417).
  // One phone number for the whole site (Kia, Oct 26, 2026): no county lines and no toll-free number,
  // whatever the CMS holds, so every template shows and calls the main line only.
  // tel: link always follows the displayed phone number.
  // Google Ads Misrepresentation fix (Kia, Nov 16, 2026, TTR-2185): no rating, no review count and no licence line anywhere on the site, whatever the CMS holds,
  // because none of them can be verified against the real Google Business Profile or a real licence number today.
  return relink({ ...s, email: "", countyLines: [], tollFree: undefined, googleRating: undefined, reviewCount: undefined, license: undefined, phoneHref: telHref(s.phone) });
});

export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`;
}

export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const cms = await sanityFetch<Testimonial[]>(`*[_type == "testimonial"] | order(order asc){ name, quote, rating, source }`, {}, ["testimonial"]);
  return cms?.length ? cms.map((t) => ({ ...t, rating: t.rating ?? 5 })) : fallbackTestimonials;
});

/* ---------- Page singletons ---------- */

/**
 * Page titles still stored in Sanity at their old wording, mapped to the shortened title. Exact matches only, so
 * an editor's new title always wins. TTR-2516: /services/ was 61 characters (target 50 to 60).
 */
const retitled: Record<string, string> = {
  "Professional Wildlife Removal Services | Pro Wildlife Removal": "Professional Wildlife Removal Services | Pro Wildlife",
};

export const getPage = cache(async (key: PageKey): Promise<PageContent> => {
  const cms = await sanityFetch<Partial<PageContent>>(`*[_id == $id][0]{ ${PAGE} }`, { id: `${key}Page` }, [`${key}Page`]);
  const page = relink(hidePlaceholders(merge(fallbackPages[key] as PageContent, cms)));
  const title = page.seo?.title;
  return title && Object.hasOwn(retitled, title) ? { ...page, seo: { ...page.seo, title: retitled[title] } } : page;
});

/* ---------- Plain pages (Sanity type "page") ---------- */

/** Addresses the site's own pages and files use; a CMS page never takes one of these. */
const reservedPages = new Set(["addition-preview", "about-us", "blog", "contact-us", "credits", "how-we-work", "privacy-policy", "service-areas", "services", "sitemap", "terms-of-service", "api", "cms", "llms.txt", "robots.txt", "sitemap.xml"]);

/** `engine`: only on a page TTR OS wrote (id "ttr-seo-..."), which renders as a content page (components/sections/ContentPageView.tsx, TTR-3659). */
export type CustomPage = PageContent & { slug: string; title: string; engine?: { body: Rich; image?: Img } };

/** Pages made in the CMS at one address like /reviews/: title, text, optional sections. Nothing is built in; no pages until the CMS has some. */
export const getCustomPages = cache(async (): Promise<CustomPage[]> => {
  const cms = await sanityFetch<{ _id?: string; title?: string; path?: string; body?: PageContent["sections"][number][] | unknown[]; sections?: PageContent["sections"]; seo?: Partial<PageContent["seo"]>; mainImage?: Img; bodyPhotos?: ({ _key?: string } & Partial<Img>)[] }[]>(
    // _id, mainImage and bodyPhotos are read only for TTR OS pages (the engine puts its photo in mainImage and inline "image" blocks in the body).
    `*[_type == "page" && defined(path)]{ _id, title, path, "body": body${RICH}, "mainImage": mainImage${IMG}, "bodyPhotos": body[_type == "image"]{ _key, "src": asset->url, alt, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, "name": asset->originalFilename }, "sections": sections[]{ ..., "image": image${IMG}, "style": ${STYLE}, "intro": intro${RICH}, "body": body${RICH}, "outro": outro${RICH}, "text": text${RICH}, cards[]{ ..., "image": image${IMG}, "text": text${RICH} }, "items": select(_type == "faqSection" => items[]->{ question, "answer": answer${RICH} }, items) }, ${SEO} }`,
    {},
    ["page"],
  );
  const pages: CustomPage[] = [];
  for (const d of cms ?? []) {
    const slug = (d.path ?? "").match(/^\/([a-z0-9]+(?:-[a-z0-9]+)*)\/$/)?.[1];
    if (!slug || !d.title || reservedPages.has(slug) || pages.some((p) => p.slug === slug)) continue;
    const seo = { title: d.seo?.title || `${d.title} | Pro Wildlife Removal`, description: d.seo?.description ?? "", noIndex: d.seo?.noIndex, image: d.seo?.image, schema: d.seo?.schema };
    // A page TTR OS wrote: its text becomes the content page's sections (TTR-3659). Every other page stays exactly as before.
    if (isEngineId(d._id)) {
      const image = d.mainImage?.src ? d.mainImage : undefined;
      const body = withBodyPhotos(Array.isArray(d.body) ? (d.body as Rich) : [], d.bodyPhotos);
      pages.push({ slug, title: d.title, hero: { heading: d.title, ...(image ? { image } : {}) }, sections: d.sections ?? [], seo, engine: { body, ...(image ? { image } : {}) } });
      continue;
    }
    const text = Array.isArray(d.body) && d.body.length ? [{ _type: "proseSection" as const, _key: "text", body: d.body as never }] : [];
    pages.push({
      slug,
      title: d.title,
      hero: { heading: d.title },
      sections: [...text, ...(d.sections ?? [])],
      seo,
    });
  }
  return relink(hidePlaceholders(pages));
});

export async function getCustomPage(slug: string) {
  return (await getCustomPages()).find((p) => p.slug === slug) ?? null;
}

/* ---------- Collections ---------- */

/** CMS documents merge over the built-in item with the same key; CMS-only items are added; built-in items missing from the CMS stay. */
function mergeList<T>(fallback: T[], cms: Partial<T>[] | null, key: (x: Partial<T>) => string | undefined, blank: (c: Partial<T>) => T): T[] {
  if (!cms?.length) return fallback;
  const byKey = new Map(fallback.map((f) => [key(f), f]));
  const merged = cms.filter((c) => key(c)).map((c) => merge(byKey.get(key(c)) ?? blank(c), c));
  // Items with the same sort value (same order number or date) keep the built-in order, not Sanity's id order.
  const place = new Map(fallback.map((f, i) => [key(f), i]));
  merged.sort((a, b) => (place.get(key(a)) ?? Infinity) - (place.get(key(b)) ?? Infinity));
  const missing = fallback.filter((f) => !cms.some((c) => key(c) === key(f)));
  return [...merged, ...missing];
}

/**
 * Link targets that reached Sanity as unfilled template placeholders (the seed copied the text before the
 * value was filled in), mapped to the URL they were meant to be. Only exact matches are swapped, so the
 * link wording never changes. TTR-2516: "${FWCB}" on /blog/do-bats-carry-rabies-florida/ led to a 404.
 */
const unfilledLinks: Record<string, string> = {
  "${FWCB}": "https://myfwc.com/conservation/you-conserve/wildlife/bats/bats-in-buildings/",
};

/** Every string in a piece of content with old service-area links swapped for the new URLs (no 301 hops on our own links). */
function relink<T>(v: T): T {
  if (typeof v === "string") return relinkAreas(Object.hasOwn(unfilledLinks, v) ? unfilledLinks[v] : v) as T;
  if (Array.isArray(v)) return v.map(relink) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, relink(x)])) as T;
  return v;
}

export const getServices = cache(async (): Promise<Service[]> => {
  const cms = await sanityFetch<Partial<Service>[]>(
    `*[_type == "service" && defined(slug.current)] | order(order asc){ "slug": slug.current, title, group, animal, order, summary, "cardImage": cardImage${IMG}, "cardVideo": cardVideo.asset->url, ${PAGE} }`,
    {},
    ["service"],
  );
  const list = mergeList(fallbackServices, cms, (s) => s.slug, (c): Service => ({ slug: c.slug ?? "", title: c.title ?? "", group: "removal", animal: "", order: 99, hero: { heading: c.title ?? "" }, sections: [], seo: { title: c.title ?? "", description: "" } }));
  // One page per animal: retired copies stay out of the site, menus and sitemap (they 301, see next.config.ts).
  return relink(hidePlaceholders(list.filter((s) => !(s.slug in movedServices)).sort((a, b) => a.order - b.order)));
});

export async function getService(slug: string) {
  return (await getServices()).find((s) => s.slug === slug) ?? null;
}

export const getLocations = cache(async (): Promise<Location[]> => {
  const cms = await sanityFetch<Partial<Location>[]>(
    `*[_type == "location" && defined(path.current)] | order(order asc){ "path": path.current, name, kind, county, order, summary, ${PAGE} }`,
    {},
    ["location"],
  );
  const list = mergeList(fallbackLocations, cms, (l) => l.path, (c): Location => ({ path: c.path ?? "", name: c.name ?? "", kind: "city", order: 999, hero: { heading: c.name ?? "" }, sections: [], seo: { title: c.name ?? "", description: "" } }));
  // /service-areas/ (Ben, Oct 26, 2026): folded pages leave the site, the rest move to their new path (lib/location-urls.ts).
  // A rat page that stays (Winter Haven) is now its city's page.
  const live = list.filter((l) => !(l.path in foldedAreas)).map((l) => ({ ...l, path: areaPath(l.path), kind: l.kind === "rat" ? ("city" as const) : l.kind }));
  return relink(hidePlaceholders(live.sort((a, b) => a.order - b.order)));
});

/** Animal-by-place pages (TTR-738), only those whose animal page is on the site. Built-in content for now; not in the CMS yet. */
export const getServicePlaces = cache(async (): Promise<ServicePlace[]> => {
  const services = new Set((await getServices()).map((s) => s.slug));
  return relink(hidePlaceholders(fallbackServicePlaces.filter((p) => services.has(p.service)).map((p) => ({ ...p, location: p.location && areaPath(p.location) })).sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.placeName.localeCompare(b.placeName))));
});

/** Every place page to link to: the new ones plus the existing pages that serve as place pages (only those still on the site). */
export const getPlacePages = cache(async (): Promise<PlacePage[]> => {
  const [places, locations] = await Promise.all([getServicePlaces(), getLocations()]);
  const live = new Set(locations.map((l) => l.path));
  // Rats in the folded cities: the "Rats in <city>" section on the city page (Cole's anchor "rats").
  const ratSections = existingPlacePages.map((p) => ({ ...p, path: areaPath(p.path), location: p.location && areaPath(p.location), anchor: "rats" }));
  return [...places.map((p) => ({ ...p, path: `services/${p.service}/${p.place}` })), ...ratSections.filter((p) => live.has(p.path))];
});

export async function getServicePlace(service: string, place: string) {
  return (await getServicePlaces()).find((p) => p.service === service && p.place === place) ?? null;
}

export async function getLocation(path: string) {
  const p = path.replace(/^\/|\/$/g, "");
  return (await getLocations()).find((l) => l.path === p) ?? null;
}

export const getPosts = cache(async (): Promise<Post[]> => {
  const cms = await sanityFetch<Partial<Post>[]>(
    `*[_type == "post" && defined(slug.current)] | order(date desc){ "id": _id, "slug": slug.current, title, excerpt, date, modified, author, "image": image${IMG}, "body": body${RICH}, "faq": faq[]{ question, "answer": answer${RICH} }, ${SEO} }`,
    {},
    ["post"],
  );
  const list = mergeList(fallbackPosts, cms, (p) => p.slug, (c): Post => ({ slug: c.slug ?? "", title: c.title ?? "", body: [], seo: { title: c.title ?? "", description: "" } }));
  return relink(hidePlaceholders(list.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))));
});

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

/* ---------- Page additions (TTR-4331, TTR-5655) ---------- */

/**
 * The published addition to the page at `path` (lib/page-addition.ts), or null. In a signed TTR OS preview it reads
 * the draft. Old service-area links in it are swapped like everywhere else. Applied by PageView and the blog post page.
 */
export const getPageAddition = cache(async (path: string): Promise<PageAdditionDoc | null> => {
  const doc = await sanityFetch<PageAdditionDoc>(PAGE_ADDITION_QUERY, { path }, ["pageAddition"]);
  return doc ? relink(doc) : null;
});

/* ---------- Photo and word swaps (TTR-6226) ---------- */

/** A built-in page's photo and word swaps (lib/photo-swaps.ts), published only. None when Sanity has none or can't be reached: the page shows as it is. */
export const getSwaps = cache(async (path: string): Promise<Swaps> => {
  const raw = await sanityFetch<Record<string, unknown>>(`*[_type == "photoSwaps" && path == $path && !(_id in path("drafts.**"))][0]{"swaps": swaps[]{_key, from, "image": image${IMG}}, textSwaps}`, { path }, ["photoSwaps"]);
  return raw ? swapsFromCms(raw, (v) => (typeof v.src === "string" && v.src ? { src: v.src, alt: typeof v.alt === "string" ? v.alt : "", width: Number(v.width) || undefined, height: Number(v.height) || undefined } : null)) : NO_SWAPS;
});
/** The page with its swaps applied, for what the page shows. Never used for metadata or JSON-LD, which keep the built-in copy. */
export async function swapped<T>(path: string, value: T): Promise<T> {
  return applySwaps(value, await getSwaps(path));
}
