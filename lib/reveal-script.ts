/**
 * Inline, dependency-free scroll reveal. Runs at the end of <body>.
 *
 * - Content stays visible if this never runs: CSS only hides [data-reveal]
 *   once <html data-reveal-ready> is set here.
 * - Elements get a data-in attribute (not a class) so React re-renders
 *   never undo it.
 * - What is already on screen when the page loads shows at once, with no
 *   fade: Chrome only counts a fading element as painted once it has faded
 *   in, which held back the largest paint (LCP) by the length of the fade.
 *   The first IntersectionObserver report says what is on screen, so the
 *   script never reads layout itself (no forced reflow on load, TTR-2516).
 *   Nothing is hidden until that report arrives, and by then everything
 *   still hidden is off screen, so the page looks the same.
 * - Everything else is queued until React has hydrated (the "pw:hydrated"
 *   event from <HydrationSignal/>). A 4s failsafe reveals everything queued
 *   if hydration never completes.
 * - Looping decorations stay paused until the page has loaded: <html data-live> is set on window load, once the
 *   browser is idle (at most 2s later), and app/globals.css only lets them run from then on (TTR-5655).
 * - [data-anim] scopes get data-playing only while on screen, so looping
 *   decorative animations never run off screen. SVG (SMIL) animations inside
 *   them are paused from the start and only run while on screen.
 */
export const revealScript = `(function(){var d=document.documentElement;function live(){d.setAttribute("data-live","")}function go(){if(window.requestIdleCallback)requestIdleCallback(live,{timeout:2000});else setTimeout(live,200)}if(document.readyState==="complete")go();else window.addEventListener("load",go,{once:true});if(!("IntersectionObserver" in window))return;var all=document.querySelectorAll("[data-reveal],[data-reveal-words]");if(!all.length){d.setAttribute("data-reveal-ready","");start();return}var first=new IntersectionObserver(function(es){first.disconnect();for(var t=0;t<es.length;t++)if(es[t].isIntersecting)es[t].target.setAttribute("data-in","");d.setAttribute("data-reveal-ready","");start()});for(var t=0;t<all.length;t++)first.observe(all[t]);function start(){var ready=!!window.__pwHydrated,queue=[];function mark(el){if(ready)el.setAttribute("data-in","");else queue.push(el)}function flush(){if(ready)return;ready=true;for(var i=0;i<queue.length;i++)queue[i].setAttribute("data-in","");queue=[];scan()}window.addEventListener("pw:hydrated",flush,{once:true});setTimeout(flush,4000);var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){var e=es[i];if(e.isIntersecting){mark(e.target);io.unobserve(e.target)}}},{rootMargin:"0px 0px -8% 0px",threshold:0.12});function smil(el,on){var s=el.querySelectorAll("svg");for(var k=0;k<s.length;k++){var v=s[k];if(v.pauseAnimations){if(on)v.unpauseAnimations();else v.pauseAnimations()}}}var pre=document.querySelectorAll("[data-anim]");for(var q=0;q<pre.length;q++)smil(pre[q],false);var play=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){var e=es[i];if(e.isIntersecting)e.target.setAttribute("data-playing","");else e.target.removeAttribute("data-playing");smil(e.target,e.isIntersecting)}});var seen=new WeakSet(),seenAnim=new WeakSet();function scan(){var els=document.querySelectorAll("[data-reveal],[data-reveal-words]");for(var i=0;i<els.length;i++){var el=els[i];if(!seen.has(el)){seen.add(el);io.observe(el)}}if(!ready)return;var an=document.querySelectorAll("[data-anim]");for(var j=0;j<an.length;j++){var a=an[j];if(!seenAnim.has(a)){seenAnim.add(a);play.observe(a)}}}scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})}})();`;
