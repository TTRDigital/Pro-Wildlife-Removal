import { richText } from "./text.ts";
import type { PageContent, Rich } from "./types";

/**
 * Available 24 hours, said quietly: once per page, in the answer about speed, and in the structured data
 * (Kia, Oct 26, 2026; the wording rules are in lib/data/content/service-places/README.md).
 *
 * The contact page's answer to "How soon can someone come out?" is stored in Sanity without it, so getPage
 * (lib/content.ts) adds it here. Only the exact old answer changes: an editor's new wording in /cms always wins.
 */
const QUESTION = "How soon can someone come out?";
const OLD_ANSWER = "Same-day appointments are often available across our service area. Call (844) 264-6254.";
const OLD_END = "Call (844) 264-6254.";
const NEW_END = "We take calls 24 hours a day at (844) 264-6254.";

type Span = { text?: string };

/** The answer with its last sentence swapped; the "service area" link before it stays. */
function withHours(answer: Rich): Rich {
  if (richText(answer) !== OLD_ANSWER) return answer;
  return answer.map((block) => {
    const children = (block as { children?: Span[] }).children;
    if (!children) return block;
    return { ...block, children: children.map((c) => (c.text?.endsWith(OLD_END) ? { ...c, text: c.text.slice(0, -OLD_END.length) + NEW_END } : c)) };
  }) as Rich;
}

export function contactHours<T extends Pick<PageContent, "sections">>(page: T): T {
  return {
    ...page,
    sections: page.sections.map((s) =>
      s._type === "faqSection" ? { ...s, items: s.items?.map((f) => (f.question === QUESTION ? { ...f, answer: withHours(f.answer) } : f)) } : s,
    ),
  };
}
