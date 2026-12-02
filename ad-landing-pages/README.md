# ad-landing-pages (placeholder on this branch)

The Vercel project "pro-wildlife-ad-pages" builds from this folder. The real ad pages live on the branch
`claude/pw-ad-landing-pages`, which has its own `vercel.json` here.

On every other branch this folder only holds a `vercel.json` whose ignore step skips that project's build,
so pull requests show it as skipped instead of failed (TTR-2525). The main site does not use this folder.

If `claude/pw-ad-landing-pages` is ever merged into `main`, keep that branch's `vercel.json` and this README
can go.
