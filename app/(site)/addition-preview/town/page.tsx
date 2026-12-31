import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocations, getPlacePages, getService, getServicePlace, getServices, getSiteSettings } from "@/lib/content";
import { placePath, withPlaceLinks } from "@/lib/place-links";
import { TOWN_PLACE, TOWN_SERVICE, townAddition } from "@/lib/page-addition-fixture";
import { PageView } from "@/components/sections/PageView";
import { previewOnly } from "../view";

/** Preview-only (TTR-5655): a test page addition on a town page, built exactly as /services/bat-removal/tampa-fl/ is. */
export const metadata: Metadata = { title: "Page addition preview (town)", robots: { index: false, follow: false } };

export default async function Page() {
  if (!previewOnly()) notFound();
  const [base, service, settings, places, services, locations] = await Promise.all([
    getServicePlace(TOWN_SERVICE, TOWN_PLACE),
    getService(TOWN_SERVICE),
    getSiteSettings(),
    getPlacePages(),
    getServices(),
    getLocations(),
  ]);
  if (!base || !service) notFound();
  const path = placePath(base);
  const page = withPlaceLinks(base, { ...base, path: path.slice(1, -1) }, places, services, locations);
  return (
    <PageView
      page={page}
      settings={settings}
      path={path}
      addition={townAddition}
      map={{ name: page.placeName, kind: page.placeKind, county: page.county }}
      crumbs={[
        { label: "Services", href: "/services/" },
        { label: service.title, href: `/services/${service.slug}/` },
        { label: page.placeName, href: path },
      ]}
    />
  );
}
