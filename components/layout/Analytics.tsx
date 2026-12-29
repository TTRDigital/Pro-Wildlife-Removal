import Script from "next/script";
import { TTR_SCRIPT, TTR_SITE_KEY } from "@/lib/ttr";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
/**
 * The GA4 property's own id is built in, so the live site counts visits without a setting in Vercel. NEXT_PUBLIC_GA_ID overrides it.
 * Tag Manager (GTM-K458279) sends to the same property, so the built-in id steps aside when a container is set.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || (GTM_ID ? "" : "G-B5VQEEHD0P");
/**
 * Counts visits only: Google's advertising cookies and signals are denied before the tag starts.
 * It runs on the live address and nowhere else, so previews and local builds stay out of the numbers.
 */
const GA_LOADER = `if(/^(www\\.)?prowildliferemoval\\.net$/.test(location.hostname)){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config','${GA_ID}');document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-track]');if(a)gtag('event',a.getAttribute('data-track'),{link_url:a.href||''})});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s)}`;

/**
 * Google Analytics 4, or Tag Manager when its env var is set, plus the TTR OS tracker
 * (visits by source and form leads; no personal data). The tracker stays off in draft preview so previews don't count as visits.
 */
export function Analytics({ preview = false }: { preview?: boolean }) {
  return (
    <>
      {/* The tracker only needs to send the visit, so it loads after the page is idle (TTR-846). */}
      {TTR_SITE_KEY && !preview ? <Script src={TTR_SCRIPT} data-site={TTR_SITE_KEY} strategy="lazyOnload" /> : null}
      {GTM_ID ? (
        <Script id="gtm" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      ) : null}
      {GA_ID && !preview ? (
        <Script id="ga" strategy="lazyOnload">
          {GA_LOADER}
        </Script>
      ) : null}
    </>
  );
}
