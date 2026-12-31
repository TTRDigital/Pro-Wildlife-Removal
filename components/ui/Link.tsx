import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * The site's links (TTR-5655, speed): next/link with prefetching on hover or tap only, not as soon as a link scrolls into
 * view. A page shows dozens of links (menu, footer, cards), and prefetching each one's page data while the page is still
 * loading took bandwidth from the page's own photos and fonts. Navigation stays client-side and instant on hover. A link
 * can still ask for more with its own prefetch prop.
 */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
