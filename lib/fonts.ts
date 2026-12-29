/* The site's fonts, shared by the root layout and app/global-not-found.tsx (which has its own <html>). */
import { Inter, Open_Sans } from "next/font/google";

// Open Sans is the text font on every page. Inter is the heading font on every page, so it is preloaded.
// Speed (TTR-5655): Roboto (the old theme) and Cal Sans, Righteous, Nunito and DM Sans (the 2025 template) are no longer loaded.
// No page uses those designs any more (every page renders the new design, components/sections/PageView.tsx), but their
// @font-face rules went into every page's inline CSS and its page data: about 100 KB of font CSS per page, three times over.
// The old designs' CSS keeps its fallbacks (Arial, sans-serif), so nothing a visitor sees changes.
// The weights stay exactly as they were (a variable font would draw weights like 800 or 300 that the browser now approximates).
const openSans = Open_Sans({ subsets: ["latin"], display: "swap", variable: "--font-open-sans", adjustFontFallback: false, fallback: ["Open Sans Fallback"], weight: ["400", "600", "700"], style: ["normal"], preload: false });
// The italic faces join the same "Open Sans" family but aren't preloaded: only a few blog posts use them (TTR-846).
const openSansItalic = Open_Sans({ subsets: ["latin"], display: "swap", variable: "--font-open-sans-italic", adjustFontFallback: false, fallback: ["Open Sans Fallback"], weight: ["400", "600", "700"], style: ["italic"], preload: false });
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter", adjustFontFallback: false, fallback: ["Inter Fallback"], weight: ["400", "500", "600", "700", "800"], preload: false });
// Fallback faces (TTR-6051): the fonts aren't preloaded, so text first shows in a fallback with Open Sans's and Inter's
// metrics and then swaps in. next/font's own fallback names only local(Arial); where Arial isn't installed (Linux, so
// the Lighthouse test machine) it fell through to a wider font, the text wrapped differently and the swap moved the
// page (CLS 0.066 on /about-us/). The faces are in app/globals.css with the same overrides next/font computes, and
// they also accept Liberation Sans and Arimo, which have Arial's exact metrics.
export const fonts = [openSans, openSansItalic, inter].map((f) => f.variable).join(" ");
