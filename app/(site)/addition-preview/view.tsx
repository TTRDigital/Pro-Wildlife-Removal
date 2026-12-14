import { notFound } from "next/navigation";
import { getPlacePages, getService, getSiteSettings } from "@/lib/content";
import { withPlacesOf } from "@/lib/place-links";
import { FIXTURE_PATH, FIXTURE_SLUG } from "@/lib/page-addition-fixture";
import type { PageAdditionDoc } from "@/lib/page-addition";
import { PageView } from "@/components/sections/PageView";

/** Preview deployments and local builds only: the production site answers 404 here (TTR-4331). */
export const previewOnly = () => process.env.VERCEL_ENV !== "production";

/** The raccoon service page exactly as /services/raccoon-removal/ builds it, with a test addition in place of its own. */
export async function AdditionPreview({ addition }: { addition: PageAdditionDoc }) {
  if (!previewOnly()) notFound();
  const [found, settings, places] = await Promise.all([getService(FIXTURE_SLUG), getSiteSettings(), getPlacePages()]);
  if (!found) notFound();
  const service = withPlacesOf(found, places);
  return (
    <PageView
      page={service}
      settings={settings}
      path={FIXTURE_PATH}
      addition={addition}
      crumbs={[
        { label: "Services", href: "/services/" },
        { label: service.title, href: FIXTURE_PATH },
      ]}
    />
  );
}
