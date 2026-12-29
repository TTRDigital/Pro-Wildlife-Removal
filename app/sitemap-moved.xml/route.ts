import { unreadAreas } from "@/lib/location-urls";
import { absoluteUrl } from "@/lib/site";

/*
 * /sitemap-moved.xml, temporary: a few old service-area addresses that 301 to /service-areas/.
 * Google keeps an old page in its results until it reads that address again and meets the redirect, and nothing on the
 * site names the old addresses any more. This list invites that read.
 * Remove this file, unreadAreas and the line in app/robots.ts once Search Console shows these addresses as
 * "Page with redirect", or by the end of April 2027 at the latest. The redirects themselves stay.
 */

export const dynamic = "force-static";

/** When the pages moved: later than Google's last read of each address. */
const MOVED = "2026-10-27T19:56:16Z";

export function GET() {
  const urls = unreadAreas.map((path) => `<url><loc>${absoluteUrl(path)}</loc><lastmod>${MOVED}</lastmod></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
