/*
 * TTR OS's client editing bar (the purple chat with "Edit this page" and "Suggest a change"). It loads on
 * TTR OS draft previews (draft mode, turned on by a signed /api/preview link, so it works on the live domain
 * too) and on Vercel preview deployments. Normal visitors on the live site never get it. On its own it does
 * nothing unless the page was opened from the client's private review link (a review token after #). The
 * site's CSP allows ttr-portal.vercel.app.
 */
export function ReviewBar({ preview }: { preview: boolean }) {
  return preview || process.env.VERCEL_ENV === "preview" ? <script defer src="https://ttr-portal.vercel.app/api/site/notes/bar" /> : null;
}
