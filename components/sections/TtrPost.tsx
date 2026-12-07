import { CalendarDays } from "lucide-react";
import type { Post, Service, SiteSettings, Testimonial } from "@/lib/types";
import { AUTHOR, CREW_PHOTOS, TTR_DESIGN, chars, photosFor, sections, splitFaq } from "@/lib/ttr-post";
import { relatedLinks } from "@/lib/post-links";
import { articleSchema, customSchema } from "@/lib/schema";
import { formatDate } from "@/lib/text";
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
import { RatingChip } from "@/components/sections/PageHero";

/**
 * TTR-3659, direction B: "Crew and photos". Only posts TTR OS writes (lib/ttr-post.ts) come here.
 * A full-width banner on one of the client's own photos of the animal, with the title, Josh Holmberg's byline and
 * the call button; the navy trust bar; the opening answer in a card; the sections as alternating bands, the longer
 * ones beside the client's photos; a band with the crew and their truck; the site's reviews on the same animal;
 * the writer's FAQ as the accordion; related services and guides; and the navy call band.
 * Every word of the post is kept, in order. The site's own posts never come here.
 */

export function TtrPost({ post, posts, services, settings, testimonials }: { post: Post; posts: Post[]; services: Service[]; settings: SiteSettings; testimonials: Testimonial[] }) {
  const path = `/blog/${post.slug}/`;
  const { body, faq } = splitFaq(post.body);
  const parts = sections(body);
  const topic = `${post.title} ${post.slug}`;
  const photos = photosFor(topic, 6);
  const hero = post.image ?? photos[0];
  const side = photos.filter((p) => p.src !== hero?.src);
  const animal = /armadillo|squirrel|raccoon|opossum|snake|bat|rat|bee|wasp/.exec(topic.toLowerCase())?.[0];
  const custom = customSchema(post.seo);
  const opening = parts[0] && !parts[0].title ? parts[0] : null;
  const rest = parts.filter((p) => p !== opening);
  let n = 0;

  return (
    <div data-ttr-design={TTR_DESIGN} data-ttr-direction="b">
      {custom ? <JsonLd data={custom} /> : <JsonLd data={articleSchema({ ...post, author: AUTHOR.name }, path)} />}
      <ReadProgress target="post-body" />
      <article>
        <header className="relative isolate overflow-hidden bg-navy text-white">
          {hero ? (
            <div className="absolute inset-0 -z-10">
              <Photo image={hero} priority sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(14_42_71/0.94)_0%,rgb(14_42_71/0.8)_45%,rgb(14_42_71/0.35)_100%)]" />
            </div>
          ) : null}
          <div className="wrap relative pt-8 pb-14 md:pt-14 md:pb-20">
            <div className="max-w-[640px] text-white/80 [&_*]:!text-white/80">
              <Breadcrumbs items={[{ label: "Blog", href: "/blog/" }, { label: post.title, href: path }]} />
            </div>
            <h1 className="max-w-[760px] text-[clamp(2rem,1.3rem+2.4vw,3.375rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-white">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-3">
                <span className="relative h-12 w-12 flex-none overflow-hidden rounded-full ring-2 ring-white/70">
                  <Photo image={AUTHOR.photo} sizes="48px" className="object-cover object-top" />
                </span>
                <span className="font-display text-[0.9375rem] leading-snug text-white/80">
                  By <strong className="text-white">{AUTHOR.name}</strong>
                  <br />
                  {AUTHOR.role}
                </span>
              </div>
              {post.date ? (
                <span className="flex items-center gap-1.5 font-display text-[0.9375rem] font-medium text-white/80">
                  <CalendarDays className="h-4 w-4 text-blue-light" strokeWidth={2} aria-hidden="true" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
              ) : null}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={settings.phoneHref} track="click_to_call">
                Call {settings.phone}
              </Button>
              <RatingChip settings={settings} light />
            </div>
          </div>
        </header>
        <TrustBar section={defaultTrust(settings)} />
        <div id="post-body">
          {opening ? (
            <div className="wrap pt-12 md:pt-16">
              <div className="max-w-[860px] rounded-[22px] border-l-[6px] border-cta bg-white p-6 shadow-[0_20px_50px_-30px_rgb(14_42_71/0.45)] ring-1 ring-line md:p-8">
                <p className="mb-2 font-display text-xs font-bold tracking-[1.5px] text-blue-deep uppercase">In short</p>
                <RichText value={opening.blocks} article className="text-[1.0625rem] leading-[1.8] md:text-lg" />
              </div>
            </div>
          ) : null}
          {rest.map((s, i) => {
            const photo = chars(s.blocks) > 450 && n < 3 && i < rest.length - 1 && i % 2 === 0 ? side[n] : undefined;
            const flip = photo ? n++ % 2 === 1 : false;
            return (
              <section key={i} className={i % 2 === 1 ? "bg-tint-2" : "bg-white"}>
                <div className={`wrap py-12 md:py-16 ${photo ? "grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14" : ""}`}>
                  <div className={`min-w-0 max-w-[780px] ${flip ? "lg:order-2" : ""}`}>
                    <RichText value={s.blocks} article className="text-[1.0625rem] leading-[1.8] md:text-lg [&_h2]:scroll-mt-36" />
                  </div>
                  {photo ? (
                    <figure className={`overflow-hidden rounded-[22px] bg-tint p-2 ring-1 ring-line lg:sticky lg:top-36 ${flip ? "lg:order-1" : ""}`}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
                        <Photo image={photo} sizes="(min-width: 1024px) 520px, calc(100vw - 48px)" />
                      </div>
                      <figcaption className="px-2 pt-2 pb-1 text-sm text-meta">{photo.alt}</figcaption>
                    </figure>
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>
      </article>
      {/* The crew and their truck: the client's own photos. */}
      {CREW_PHOTOS.length >= 3 ? (
        <section className="bg-navy py-14 text-white md:py-20">
          <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <p className="font-display text-xs font-bold tracking-[1.5px] text-blue-light uppercase">Written by</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="relative h-20 w-20 flex-none overflow-hidden rounded-full ring-4 ring-white/20">
                  <Photo image={AUTHOR.photo} sizes="80px" className="object-cover object-top" />
                </span>
                <div>
                  <p className="font-display text-2xl font-extrabold">{AUTHOR.name}</p>
                  <p className="text-white/70">{AUTHOR.role}</p>
                </div>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={settings.phoneHref} track="click_to_call">
                  Call {settings.phone}
                </Button>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {CREW_PHOTOS.slice(0, 4).map((p) => (
                <li key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-[16px] ring-1 ring-white/10">
                  <Photo image={p} sizes="(min-width: 1024px) 320px, 45vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <ReviewsSection section={{ _type: "reviewsSection", _key: "reviews", tone: "tint", match: animal }} testimonials={testimonials} settings={settings} />
      {faq.length ? <FaqSection section={{ _type: "faqSection", _key: "faq", tone: "white", heading: "Frequently Asked Questions", items: faq }} /> : null}
      <AreasSection section={relatedLinks(post, posts, services)} />
      <CtaSection settings={settings} />
    </div>
  );
}
