import { Fragment } from "react";
import { Check, ChevronDown, UserRound } from "@/components/ui/lucide";
import type { CustomPage } from "@/lib/content";
import { getServices, getTestimonials } from "@/lib/content";
import { imgKey, type Img, type SiteSettings, type Tone } from "@/lib/types";
import { TTR_DESIGN, contentLayout, hasFaqSchema, plainText, relatedServices } from "@/lib/content-page";
import { customSchema, webPageSchema } from "@/lib/schema";
import { postTopic, topics } from "@/lib/topics";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/HighlightText";
import { HeroSlides } from "@/components/ui/HeroSlides";
import { JsonLd, PageJsonLd } from "@/components/ui/JsonLd";
import { RichText } from "@/components/ui/RichText";
import { CtaSection } from "./CtaSection";
import { FaqSection } from "./FaqSection";
import { RatingChip, heroSlides, perks } from "./PageHero";
import { heroCtas } from "./PageView";
import { TextColumns } from "./ProseSection";
import { SectionHeader, SectionShell } from "./SectionShell";
import { Sections } from "./Sections";
import { ReviewsSection } from "./ReviewsSection";
import { ServiceCard } from "./ServicesSection";
import { TrustBar, defaultTrust } from "./TrustBar";

/** The animal each service is about, as the blog's topics find it, plus dead animal removal. */
const animalTests: Record<string, RegExp> = {
  ...Object.fromEntries(topics.map((t) => [t.key, t.test])),
  "dead-animal": /\bdead (animals?|rats?|raccoons?|opossums?|possums?|squirrels?|bats?|snakes?)\b|\bcarcass/,
};

/**
 * A content page written by TTR OS (TTR-3659; Sanity type "page", id "ttr-seo-..."), in the service-page family and
 * calm: the site's tint banner with the H1, the business name as the byline, the call button and a real photo of the
 * animal the page is about (the engine's own photo first when it has one); the navy trust bar; the opening text with
 * "In this guide" beside it; one band per h2 in the site's text layout, alternating white and tint; the questions as
 * the site's FAQ accordion; related service cards, closest match first; and the navy closing call band.
 * Every word on it is the page's own text or already on the site. Other CMS pages keep PageView.
 */
export async function ContentPageView({ page, settings, path, crumbs }: { page: CustomPage; settings: SiteSettings; path: string; crumbs: Crumb[] }) {
  const body = page.engine?.body ?? [];
  const layout = contentLayout(body);
  const [services, testimonials] = await Promise.all([getServices(), getTestimonials()]);
  const topic = postTopic({ title: page.title, slug: page.slug });
  const own = page.engine?.image;
  const photos: Img[] | undefined = own ? [own, ...(topic?.images ?? [])] : topic?.images;
  const related = relatedServices(services, { title: page.title, text: plainText(body) }, animalTests);
  // Each card gets the client's own photo of its animal that the page does not show yet (never the same photo twice).
  const slides = heroSlides(page.hero, photos);
  const shown = new Set(slides.map(imgKey));
  const cardPhotos = related.map((s) => {
    const pool = topics.find((t) => t.key === s.animal)?.images ?? [];
    const pick = pool.find((p) => p.src.startsWith("/images/library/") && !shown.has(imgKey(p))) ?? pool.find((p) => !shown.has(imgKey(p)));
    if (pick) shown.add(imgKey(pick));
    return pick;
  });

  // The page's own JSON-LD (seo.schema) when it is valid, else the site's WebPage data with the sections as parts.
  const ownSchema = customSchema(page.seo);
  const schema = ownSchema ?? webPageSchema(path, page.seo.title, page.seo.description, layout.guide);
  // The FAQ accordion adds FAQPage data unless the page's own JSON-LD already has it.
  const faqSchema = !(ownSchema && hasFaqSchema(page.seo.schema));

  // The text's bands in order (the FAQ where the writer put it), alternating tint and white after the white opening band.
  const showGuide = layout.guide.length > 2;
  const order: { part?: (typeof layout.parts)[number]; faq: boolean }[] = layout.parts.map((p) => ({ part: p, faq: false }));
  if (layout.faq) order.splice(layout.faqAt, 0, { faq: true });
  const tone = (i: number): Tone => (i % 2 === 0 ? "tint" : "white");
  // The client's real reviews (TTR-5413, TTR-6238): the same Google review cards as the rest of the site, never marked up (TTR-2510).
  const hasReviews = testimonials.length > 0;
  const after = order.length + (page.sections.length ? 1 : 0) + (hasReviews ? 1 : 0);

  // <body> is in the root layout that every page shares, so the design mark sits on this template's outermost element
  // (display: contents, so the layout is untouched). It is in the server HTML.
  return (
    <div data-ttr-design={TTR_DESIGN} className="contents">
      <PageJsonLd path={path} />
      <JsonLd data={schema} />
      <ContentHero page={page} settings={settings} crumbs={crumbs} slides={slides} />
      <TrustBar section={defaultTrust(settings)} />

      {layout.intro.length || showGuide ? (
        <SectionShell tone="white">
          <div className={`grid gap-8 ${showGuide && layout.intro.length ? "lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14" : ""}`}>
            {showGuide ? (
              // Phones: the section list folds away above the text, like the blog's.
              <details className={`group rounded-2xl border border-line bg-tint-2 lg:hidden ${layout.intro.length ? "" : "mx-auto w-full max-w-[860px]"}`}>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 font-display font-bold text-navy">
                  In this guide
                  <ChevronDown className="h-5 w-5 transition-transform duration-200 group-open:rotate-180" strokeWidth={2.25} aria-hidden="true" />
                </summary>
                <GuideList items={layout.guide} />
              </details>
            ) : null}
            {layout.intro.length ? (
              <div className="min-w-0" data-reveal>
                <RichText value={layout.intro} className="max-w-[760px] text-[1.0625rem] leading-[1.8] md:text-lg" />
              </div>
            ) : null}
            {showGuide ? (
              <nav aria-label="In this guide" className={`hidden rounded-[22px] border border-line bg-tint-2 p-5 lg:block ${layout.intro.length ? "lg:self-start" : "mx-auto w-full max-w-[860px]"}`}>
                <p className="mb-2 font-display text-xs font-bold tracking-[1.5px] text-blue-deep uppercase">In this guide</p>
                <ol className="grid gap-0.5">
                  {layout.guide.map((g) => (
                    <li key={g.id}>
                      <a href={`#${g.id}`} className="block rounded-lg px-2 py-1.5 text-[0.9375rem] leading-snug font-medium text-navy hover:bg-white hover:text-blue-deep">
                        {g.name}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
          </div>
        </SectionShell>
      ) : null}

      {order.map((o, i) =>
        o.faq && layout.faq ? (
          <FaqSection
            key="faq"
            id={layout.faq.id}
            schema={faqSchema}
            section={{ _type: "faqSection", _key: "faq", tone: tone(i), heading: layout.faq.heading, intro: layout.faq.intro.length ? layout.faq.intro : undefined, items: layout.faq.items }}
          />
        ) : o.part ? (
          <Fragment key={o.part.id}>
            <span id={o.part.id} className="block" aria-hidden="true" />
            <TextColumns tone={tone(i)} heading={o.part.heading} body={o.part.body} />
          </Fragment>
        ) : null,
      )}

      {page.sections.length ? <Sections sections={page.sections} closing={false} reviews={false} /> : null}

      {hasReviews ? (
        <ReviewsSection section={{ _type: "reviewsSection", _key: "reviews", tone: tone(after - 1) }} testimonials={testimonials} settings={settings} />
      ) : null}

      {related.length ? (
        <SectionShell tone={tone(after)}>
          <SectionHeader heading="Related services" />
          <div className="flex flex-wrap justify-center gap-6 [&>*]:basis-full sm:[&>*]:basis-[calc(50%-0.75rem)] lg:[&>*]:basis-[calc(33.333%-1rem)]">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} s={s} index={i} image={cardPhotos[i]} />
            ))}
          </div>
        </SectionShell>
      ) : null}

      <CtaSection settings={settings} />
    </div>
  );
}

function GuideList({ items }: { items: { name: string; id: string }[] }) {
  return (
    <ol className="grid gap-1 px-5 pb-4">
      {items.map((g) => (
        <li key={g.id}>
          <a href={`#${g.id}`} className="flex min-h-11 items-center text-[0.975rem] font-medium text-blue-deep hover:underline">
            {g.name}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * The site's page banner (PageHero) with a byline: soft tint and glow, the trail, the H1, the business name, the call
 * buttons with the two perks, and the photo frame on the right (below the copy on phones). The photos change slowly.
 */
function ContentHero({ page, settings, crumbs, slides }: { page: CustomPage; settings: SiteSettings; crumbs: Crumb[]; slides: Img[] }) {
  const ctas = heroCtas(page.hero, settings);
  return (
    <section className="relative overflow-hidden bg-tint">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(30_155_240/0.18),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgb(180_90_0/0.08),transparent)]" />
      <div className="wrap relative grid items-center gap-9 pt-7 pb-12 md:pt-10 min-[900px]:grid-cols-[54fr_46fr] min-[900px]:gap-14 min-[900px]:pt-14 min-[900px]:pb-20">
        <div className="min-w-0">
          <Breadcrumbs items={crumbs} />
          <Heading as="h1" text={page.hero.heading} className="text-h1 font-extrabold tracking-[-0.03em]" />
          {/* No person is named on the site's new pages yet, so the byline is the business, like the engine's blog posts. */}
          <p className="mt-5 flex items-center gap-1.5 font-display text-[0.9375rem] font-medium text-meta">
            <UserRound className="h-4 w-4 text-blue-deep" strokeWidth={2} aria-hidden="true" />
            {settings.name}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {ctas.map((c, i) => (
              <Button key={c.href + i} href={c.href} variant={i === 0 ? "primary" : "outline"} className="w-full sm:w-auto">
                {c.label}
              </Button>
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-display text-[0.9375rem] font-semibold text-navy">
            {perks.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-blue-deep" strokeWidth={3} aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <RatingChip settings={settings} className="mt-1" />
        </div>
        <div className="relative h-[250px] overflow-hidden rounded-[22px] shadow-[0_30px_60px_-30px_rgb(14_42_71/0.55)] ring-1 ring-navy/5 sm:h-[340px] min-[900px]:h-[460px]">
          <HeroSlides images={slides} sizes="(min-width: 1280px) 526px, (min-width: 900px) 41vw, calc(100vw - 48px)" />
        </div>
      </div>
    </section>
  );
}
