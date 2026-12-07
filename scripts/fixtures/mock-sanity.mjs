// Local test only (TTR-3659): answers the site's Sanity query for "page" documents from scripts/fixtures/content-pages.json,
// so a local build shows the fixture pages without anything being written to Sanity. Every other query goes to Sanity as usual.
// usage: NODE_OPTIONS="--import ./scripts/fixtures/mock-sanity.mjs" npm run build
// Refuses to load on Vercel, so it can never change a real build.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

if (process.env.VERCEL) throw new Error("mock-sanity.mjs is for local builds only");

const file = fileURLToPath(new URL("./content-pages.json", import.meta.url));
const pages = JSON.parse(readFileSync(file, "utf8")).pages;
const real = globalThis.fetch;

globalThis.fetch = async function (input, init) {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input?.url;
  if (url && /^https:\/\/[a-z0-9]+\.api(cdn)?\.sanity\.io\/.*\/data\/query\//.test(url)) {
    const query = new URL(url).searchParams.get("query") ?? "";
    if (/^\*\[_type == "page" && defined\(path\)\]/.test(query)) {
      return new Response(JSON.stringify({ result: pages }), { status: 200, headers: { "content-type": "application/json" } });
    }
  }
  return real(input, init);
};
