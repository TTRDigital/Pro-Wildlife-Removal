import type { Metadata } from "next";
import { getPage, getPageAddition, getPosts, getSiteSettings } from "@/lib/content";
import { applyAddition } from "@/lib/page-addition";
import { pageMetadata } from "@/lib/seo";
import { customSchema, webPageSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";
import { JsonLd, PageJsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { PostCard } from "@/components/sections/PostsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { BlogTopics } from "@/components/ui/BlogTopics";
import { postTopic, topics } from "@/lib/topics";

const PATH = "/blog/";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getPage("blog")).seo, PATH);
}

/**
 * Blog index in the service-page family: tint header with the title and the call button, then
 * topic buttons (one per animal) over every post as a photo card, the newest one wide.
 */
export default async function BlogIndex() {
  const [own, posts, settings, addition] = await Promise.all([getPage("blog"), getPosts(), getSiteSettings(), getPageAddition(PATH)]);
  // An approved TTR OS change (TTR-4331): this page shows only its H1 from it.
  const page = applyAddition(own, addition);
  return (
    <>
      <PageJsonLd path={PATH} />
      <JsonLd data={customSchema(page.seo) ?? webPageSchema(PATH, page.seo.title, page.seo.description, [])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/blog/${p.slug}/`), name: p.title })),
        }}
      />
      <section className="relative overflow-hidden bg-tint">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(30_155_240/0.18),transparent)]" />
        <div className="wrap relative pt-7 pb-12 md:pt-10 min-[900px]:pt-14 min-[900px]:pb-16">
          <Breadcrumbs items={[{ label: "Blog", href: PATH }]} />
          <h1 className="text-h1 font-extrabold tracking-[-0.03em]">{page.hero.heading}</h1>
          <div className="mt-7">
            <Button href={settings.phoneHref} className="w-full sm:w-auto">
              Call {settings.phone}
            </Button>
          </div>
        </div>
      </section>
      <section className="section bg-white" aria-labelledby="latest-guides">
        <div className="wrap">
          {/* The cards' titles are h3s: a heading for the list keeps the outline in order (Wade, accessibility). */}
          <h2 id="latest-guides" className="sr-only">
            Latest guides
          </h2>
          <BlogTopics topics={topics.map((t) => ({ key: t.key, label: t.label, count: posts.filter((p) => postTopic(p)?.key === t.key).length })).filter((t) => t.count > 0)}>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => {
                const key = postTopic(p)?.key ?? "other";
                // its place among the posts on the same animal, so each card gets its own photo
                const nth = posts.slice(0, i).filter((q) => (postTopic(q)?.key ?? "other") === key).length;
                return (
                  <li key={p.slug} data-topic={key} className={i === 0 ? "blog-featured md:col-span-2 lg:col-span-3" : undefined}>
                    <PostCard post={p} index={i} featured={i === 0} nth={nth} />
                  </li>
                );
              })}
            </ul>
          </BlogTopics>
        </div>
      </section>
      <CtaSection settings={settings} />
    </>
  );
}
