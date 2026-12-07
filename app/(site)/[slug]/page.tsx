import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCustomPage, getCustomPages, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/sections/PageView";
import { ContentPageView } from "@/components/sections/ContentPageView";

/*
 * Plain pages made in the CMS (document type "page"), at one-segment addresses like /reviews/.
 * Published pages are built at their address. Like blog posts, an address not in the build renders on request,
 * so a new draft opened from a TTR OS preview link shows (TTR-3491); any address with no page is still a 404.
 * The site's own pages (about-us, services ...) are real routes and always win over this one.
 */
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getCustomPages()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const page = await getCustomPage(slug);
  if (!page) return {};
  return pageMetadata(page.seo, `/${slug}/`, page.hero.image);
}

export default async function CustomPage(props: PageProps<"/[slug]">) {
  const { slug } = await props.params;
  const [page, settings] = await Promise.all([getCustomPage(slug), getSiteSettings()]);
  if (!page) notFound();
  const path = `/${slug}/`;
  const crumbs = [{ label: page.title, href: path }];
  // A page TTR OS wrote (id "ttr-seo-...", drafts too) gets the content page layout (TTR-3659); every other page is unchanged.
  if (page.engine) return <ContentPageView page={page} settings={settings} path={path} crumbs={crumbs} />;
  return <PageView page={page} settings={settings} path={path} crumbs={crumbs} />;
}
