/**
 * Phone only (Kia, Dec 15, 2026; the client: "let's keep it calls only for now"): the site takes requests by phone
 * and shows no email address, whatever the CMS holds, until the client chooses otherwise (TTR-4417).
 *
 * The CMS still holds copy from before: an email address in the "send a message" FAQ, "or email us" in the
 * contact page's description and "see the contact page for our email" in an About FAQ. Every published read
 * (lib/sanity/fetch.ts) passes through scrubRemovedContacts, which rewrites exactly those words and removes any
 * mention of the old addresses. An editor's new wording in /cms is left as it is.
 */

/** The answer to "Can I send a message instead of calling?", here and in the built-in content (lib/data/content/page-extras.ts). */
export const MESSAGE_ANSWER =
  "Not at the moment. We take every request by phone, so we can ask the right questions and book your inspection on the same call. Call (844) 264-6254 and tell us your town and what you\u2019ve noticed.";

const ADDRESSES = String.raw`(?:holmberg\.josh@yahoo\.com|customerservice@prowildliferemoval\.net)`;
const HAS_ADDRESS = new RegExp(ADDRESSES, "i");

/** Exact old wordings, each mapped to its phone-only replacement. */
const REWRITES: [RegExp, string][] = [
  // The FAQ's old answer, with either address, and the phone-only answer the site showed from Dec 15 to 19.
  [
    new RegExp(String.raw`Yes\. Email ${ADDRESSES} with your town and what you['\u2019]ve noticed, or call \(844\) 264-6254\.`, "gi"),
    MESSAGE_ANSWER,
  ],
  [
    /Yes\. Calling is the fastest way: \(844\) 264-6254, any time, day or night\. Tell us your town and what you['\u2019]ve noticed\./g,
    MESSAGE_ANSWER,
  ],
  // /contact-us/ description (what Google shows under the link).
  [/\(844\) 264-6254 or email us for /g, "(844) 264-6254 for "],
  // Any other mention of the old addresses.
  [new RegExp(String.raw`\s*${ADDRESSES}`, "gi"), ""],
];

function rewrite(text: string): string {
  return REWRITES.reduce((s, [from, to]) => s.replace(from, to), text);
}

type Span = { _type?: string; text?: string; marks?: string[] };

/**
 * About FAQ "How do I set up an inspection?": "Call (844) 264-6254, or see the [contact page] for our email. Same-day
 * appointments are often available." The link is its own span, so the sentence is mended across the three spans.
 */
function dropEmailPointer(children: Span[]): Span[] {
  const i = children.findIndex(
    (c, j) =>
      typeof c.text === "string" &&
      c.text.endsWith(", or see the ") &&
      children[j + 1]?.text === "contact page" &&
      (children[j + 2]?.text ?? "").startsWith(" for our email."),
  );
  if (i < 0) return children;
  const before = { ...children[i], text: children[i].text!.slice(0, -", or see the ".length) + "." };
  const after = { ...children[i + 2], text: children[i + 2].text!.slice(" for our email.".length) };
  return [...children.slice(0, i), before, ...(after.text ? [after] : []), ...children.slice(i + 3)];
}

export function scrubRemovedContacts(v: unknown): unknown {
  if (typeof v === "string") {
    return HAS_ADDRESS.test(v) || v.includes("Yes. Calling is the fastest way") || v.includes("or email us") ? rewrite(v) : v;
  }
  if (Array.isArray(v)) return v.map(scrubRemovedContacts);
  if (v && typeof v === "object") {
    const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, scrubRemovedContacts(x)])) as Record<string, unknown>;
    if (o._type === "block" && Array.isArray(o.children)) o.children = dropEmailPointer(o.children as Span[]);
    return o;
  }
  return v;
}
