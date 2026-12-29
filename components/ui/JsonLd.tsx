import { cleanSchema } from "@/lib/schema";
import { overrideFor, overrideSchema, pagesWithSchema } from "@/lib/seo-overrides";
import { UnlessReplaced } from "@/components/ui/UnlessReplaced";

type Data = Record<string, unknown> | Record<string, unknown>[];

/** Pages whose structured data comes from seo/overrides.json. */
const replaced = pagesWithSchema();

/**
 * Renders a JSON-LD block, escaped so content can never close the tag. Every block goes through cleanSchema,
 * so no review, rating or PestControl type is ever printed, whatever a page or the CMS passes in (TTR-2510).
 */
function Block({ data }: { data: Data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(cleanSchema(data)).replace(/</g, "\\u003c") }}
    />
  );
}

/** A block the site makes itself. It stays off a page whose data comes from seo/overrides.json (PageJsonLd), so nothing is listed twice. */
export function JsonLd({ data }: { data: Data }) {
  const block = <Block data={data} />;
  return replaced.length ? <UnlessReplaced pages={replaced}>{block}</UnlessReplaced> : block;
}

/** The page's structured data from seo/overrides.json, if it has any there. Every page prints this once. */
export function PageJsonLd({ path }: { path: string }) {
  const data = overrideSchema(overrideFor(path));
  return data ? <Block data={data} /> : null;
}

export function faqPageSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
