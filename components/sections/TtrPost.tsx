import { CalendarDays, Check } from "lucide-react";
import type { Post, Service, SiteSettings, Testimonial } from "@/lib/types";
import { AUTHOR, TTR_DESIGN, chars, photosFor, sections, splitFaq } from "@/lib/ttr-post";
import { relatedLinks } from "@/lib/post-links";
import { articleSchema, customSchema } from "@/lib/schema";
import { formatDate, slugify } from "@/lib/text";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RichText } from "@/components/ui/RichText";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { ReadProgress } from "@/components/ui/ReadProgress";
import { CtaSection } from "@/components/sections/CtaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { AreasSection } from "@/components/sections/AreasSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { TrustBar, defaultTrust } from "@/components/sections/TrustBar";
import { RatingChip, perks } from "@/components/sections/PageHero";

/**
 * TTR-3659, direction A: "Josh's field guide". Only posts TTR OS writes (lib/ttr-post.ts) come here.
 * The post header with one of the client's own photos of the animal, Josh Holmberg's byline with his photo, the
 * call button and the Google rating; the site's navy trust bar; the text with the client's photos between
 * sections beside the sticky call card and guide menu; the site's reviews on the same animal; the writer's FAQ as
 * the site's accordion (with FAQPage data); related services and guides; and the navy call band.
 * Every word of the post is kept, in order. The site's own posts never come here.
 */

/** A photo before every third section (the 2nd, 5th, 8th...), never before the last. */
const PHOTO_EVERY = 3;

export function TtrPost({ post, posts, services, settings, testimonials }: { post: Post; posts: Post[]; services: Service[]; settings: SiteSettings; testimonials: Testimonial[] }) {
  const path = `/blog/${post.slug}/`;
  const { body, faq } = splitFaq(post.body);
  const parts = sections(body);
  const topic = `${post.title} ${post.slug}`;
  const photos = photosFor(topic, 6);
  const hero = post.image ?? photos[0];
  const between = photos.filter((p) => p.src !== hero?.src);
  const heads = parts.filter((s) => s.title).map((s) => ({ name: s.title, id: slugify(s.title) }));
  const animal = /armadillo|squirrel|raccoon|opossum|snake|bat|rat|bee|wasp/.exec(topic.toLowerCase())?.[0];
  const custom = customSchema(post.seo);
  let shown = 0;

  return (
    <div data-ttr-design={TTR_DESIGN} data-ttr-direction="a">
      {custom ? <JsonLd data={custom} /> : <JsonLd data={articleSchema({ ...post, author: AUTHOR.name }, path)} />}
      <ReadProgress target="post-body" />
      <article>
        <header className="relative overflow-hidden bg-tint">
          <div className="wrap relative grid items-center gap-9 pt-7 pb-12 md:pt-10 min-[900px]:grid-cols-[54fr_46fr] min-[900px]:gap-14 min-[900px]:pt-14 min-[900px]:pb-16">
            <div className="min-w-0">
              <Breadcrumbs items={[{ label: "Blog", href: "/blog/" }, { label: post.title, href: path }]} />
              <h1 className="text-[clamp(2rem,1.3rem+2.2vw,3.125rem)] leading-[1.1] font-extrabold tracking-[-0.03em]">{post.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <div className="flex items-center gap-3">
                  <span className="relative h-12 w-12 flex-none overflow-hidden rounded-full ring-2 ring-blue/40">
                    <Photo image={AUTHOR.photo} sizes="48px" className="object-cover object-top" />
                  </span>
                  <span className="font-display text-[0.9375rem] leading-snug text-meta">
                    By <strong className="text-navy">{AUTHOR.name}</strong>
                    <br />
                    {AUTHOR.role}
                  </span>
                </div>
                {post.date ? (
                  <span className="flex items-center gap-1.5 font-display text-[0.9375rem] font-medium text-meta">
                    <CalendarDays className="h-4 w-4 text-blue-deep" strokeWidth={2} aria-hidden="true" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </span>
                ) : null}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button href={settings.phoneHref} className="w-full sm:w-auto" track="click_to_call">
                  Call {settings.phone}
                </Button>
                <RatingChip settings={settings} />
              </div>
            </div>
            {hero ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-[0_30px_60px_-30px_rgb(14_42_71/0.55)] ring-1 ring-navy/5">
                <Photo image={hero} priority sizes="(min-width: 1280px) 526px, (min-width: 900px) 41vw, calc(100vw - 48px)" />
              </div>
            ) : null}
          </div>
        </header>
        <TrustBar section={defaultTrust(settings)} />
        <div id="post-body" className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div className="min-w-0 max-w-[760px]">
            {parts.map((s, i) => {
              const photo = s.title && i % PHOTO_EVERY === 2 && i < parts.length - 1 && chars(s.blocks) > 300 ? between[shown++] : undefined;
              return (
                <div key={i}>
                  {photo ? (
                    <figure className="my-10 overflow-hidden rounded-[22px] bg-tint-2 p-2 ring-1 ring-line">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[16px]">
                        <Photo image={photo} sizes="(min-width: 1024px) 740px, calc(100vw - 48px)" />
                      </div>
                      <figcaption className="px-2 pt-2 pb-1 text-sm text-meta">{photo.alt}</figcaption>
                    </figure>
                  ) : null}
                  <RichText value={s.blocks} article className="text-[1.0625rem] leading-[1.8] md:text-lg [&_h2]:scroll-mt-36" />
                </div>
              );
            })}
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-36 grid gap-5">
              <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-navy via-navy-3 to-navy-2 p-6 text-center text-white shadow-[0_24px_50px_-28px_rgb(14_42_71/0.6)]">
                <span className="inline-flex rounded-md bg-cta px-2.5 py-1 font-display text-xs font-extrabold tracking-[1px] uppercase">Free Inspection</span>
                <a href={settings.phoneHref} data-track="click_to_call" className="mt-4 block font-display text-[1.75rem] leading-none font-extrabold whitespace-nowrap hover:text-blue-light">
                  {settings.phone}
                </a>
                <ul className="mt-4 grid justify-center gap-1.5">
                  {perks.map((p) => (
                    <li key={p} className="flex items-center gap-2 font-display text-[0.9375rem] font-semibold">
                      <Check className="h-4 w-4 text-blue-light" strokeWidth={3} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button href={settings.phoneHref} className="mt-5 w-full px-4 whitespace-nowrap">
                  Call Now
                </Button>
                <RatingChip settings={settings} light className="mt-4 justify-center" />
              </div>
              {heads.length > 2 ? (
                <nav aria-label="In this guide" className="max-h-[calc(100vh-34rem)] min-h-40 overflow-y-auto rounded-[22px] border border-line bg-tint-2 p-5">
                  <p className="mb-2 font-display text-xs font-bold tracking-[1.5px] text-blue-deep uppercase">In this guide</p>
                  <ol className="grid gap-0.5">
                    {heads.map((p) => (
                      <li key={p.id}>
                        <a href={`#${p.id}`} className="block rounded-lg px-2 py-1.5 text-[0.9375rem] leading-snug font-medium text-navy hover:bg-white hover:text-blue-deep">
                          {p.name}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
            </div>
          </aside>
        </div>
      </article>
      <ReviewsSection section={{ _type: "reviewsSection", _key: "reviews", tone: "tint", match: animal }} testimonials={testimonials} settings={settings} />
      {faq.length ? <FaqSection section={{ _type: "faqSection", _key: "faq", tone: "white", heading: "Frequently Asked Questions", items: faq }} /> : null}
      <AreasSection section={relatedLinks(post, posts, services)} />
      <CtaSection settings={settings} />
    </div>
  );
}
