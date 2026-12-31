import type { Cta, Hero, PageContent, SiteSettings } from "@/lib/types";
import { getLocations, getPageAddition, getPosts, getServices, getTestimonials, swapped } from "@/lib/content";
import { applyAddition, type PageAdditionDoc } from "@/lib/page-addition";
import { callCtas } from "@/lib/cta";
import { customSchema, webPageSchema } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { JsonLd, PageJsonLd } from "@/components/ui/JsonLd";
import { ClassicHero, ClassicSections, classicHeroBg, type ClassicData } from "@/components/old/Classic";
import { RefreshHero, RefreshSections } from "@/components/old/Refresh";
import { sectionIds, sectionName } from "@/components/old/theme";
import { HomeHero, PageHero, heroSlides } from "./PageHero";
import { animalSections, pageAnimal } from "@/lib/topics";
import { MapSection, type MapPlace } from "./MapSection";
import { CtaSection } from "./CtaSection";
import { TrustBar, defaultTrust } from "./TrustBar";
import { Sections } from "./Sections";

/** Hero buttons: the page's own non-phone button (or the header button) first, then the phone number (the page's own line if it has one). */
export function heroCtas(hero: Hero, settings: SiteSettings, primary?: Cta): Cta[] {
  const own = hero.ctas ?? [];
  const main = primary ?? own.find((c) => !c.href.startsWith("tel:")) ?? settings.headerCta;
  // One number for the whole site (the client's wish, Oct 26): a page's own tel button (old county lines) calls the main line.
  const phone = { label: `Call ${settings.phone}`, href: settings.phoneHref };
  return callCtas([main.href.startsWith("tel:") ? phone : main, phone], settings.phone, settings.phoneHref);
}

async function oldDesignData(settings: SiteSettings): Promise<ClassicData> {
  const [testimonials, services, locations, posts] = await Promise.all([getTestimonials(), getServices(), getLocations(), getPosts()]);
  return { settings, testimonials, services, locations, posts };
}

/**
 * A whole page in the design it has on the live site: the old theme
 * ("classic", most pages), the 2025 template ("refresh") or the
 * bat-removal design ("new", which adds reviews and the CTA band when the
 * page has none). Every section gets an anchor id, listed in the page's
 * WebPage schema.
 */
export async function PageView({
  page,
  settings,
  path,
  crumbs,
  primary,
  closing = true,
  map,
  addition,
}: {
  page: PageContent;
  settings: SiteSettings;
  path: string;
  crumbs?: Crumb[];
  primary?: Cta;
  closing?: boolean;
  /** A county or city page: its map, just before the closing band (Kia). */
  map?: MapPlace;
  /** Only the preview-only page (app/(site)/addition-preview) passes one; every other page reads its own by path. */
  addition?: PageAdditionDoc | null;
}) {
  // An approved TTR OS change to this page (TTR-4331, lib/page-addition.ts): none until one is published.
  page = applyAddition(page, addition === undefined ? await getPageAddition(path) : addition);
  // Every page uses the new design now (Kia, Oct 26); the old ones stay only as code until they are removed.
  const design = "new" as PageContent["design"];
  const topic = pageAnimal(path);
  const animal = topic?.images;
  // An animal's page shows only that animal in its photos, none twice (Kia).
  if (animal) page = { ...page, sections: animalSections(page.sections, animal, heroSlides(page.hero, animal)) };
  const ids = sectionIds(page.sections, ["top", "main"]);
  const parts = page.sections.flatMap((s, i) => {
    const name = sectionName(s);
    return name ? [{ name, id: ids[i] }] : [];
  });
  const schema = (
    <>
      <PageJsonLd path={path} />
      <JsonLd data={customSchema(page.seo) ?? webPageSchema(path, page.seo.title, page.seo.description, parts)} />
    </>
  );
  // The client's photo and word swaps from Edit your website (lib/photo-swaps.ts, TTR-6226), after the page's own photo picks and after its schema:
  // only what the page shows changes. None until the client swaps one.
  page = await swapped(path, page);

  // With a map: the page's own closing band (its last section, if a call band) comes after the map.
  const last = page.sections.at(-1);
  const band = map && last?._type === "ctaSection" ? [last] : [];
  const beforeBand = band.length ? page.sections.slice(0, -1) : page.sections;

  if (design === "new") {
    return (
      <>
        {schema}
        {path === "/" ? (
          <HomeHero hero={page.hero} ctas={heroCtas(page.hero, settings, primary)} settings={settings} />
        ) : (
          <PageHero hero={page.hero} crumbs={crumbs} ctas={heroCtas(page.hero, settings, primary)} settings={settings} animal={animal} animalKey={topic?.key} />
        )}
        {page.sections.some((s) => s._type === "trustBar") ? null : <TrustBar section={defaultTrust(settings)} />}
        {map ? (
          // the map goes just before the closing call band
          <>
            <Sections sections={beforeBand} ids={ids} closing={false} reviews={!band.length} />
            <MapSection place={map} settings={settings} />
            {band.length ? <Sections sections={band} ids={ids.slice(beforeBand.length)} closing={false} reviews={false} /> : closing ? <CtaSection settings={settings} /> : null}
          </>
        ) : (
          <Sections sections={page.sections} ids={ids} closing={closing} />
        )}
      </>
    );
  }

  const data = await oldDesignData(settings);
  return (
    <>
      {schema}
      {crumbs ? <Breadcrumbs items={crumbs} visible={false} /> : null}
      {design === "refresh" ? (
        <>
          <RefreshHero hero={page.hero} settings={settings} />
          <RefreshSections sections={page.sections} data={data} />
        </>
      ) : (
        <>
          <ClassicHero hero={page.hero} settings={settings} />
          <ClassicSections sections={page.sections} data={data} heroBg={classicHeroBg(page.hero)} />
        </>
      )}
    </>
  );
}
