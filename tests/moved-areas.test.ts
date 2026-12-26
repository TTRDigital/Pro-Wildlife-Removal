// The temporary sitemap may list only old addresses that redirect, each in one hop, to a page under /service-areas/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { areaRedirects, unreadAreas } from "../lib/location-urls.ts";

test("every address in /sitemap-moved.xml redirects straight to a new service-area page", () => {
  const to = new Map(areaRedirects());
  assert.ok(unreadAreas.length > 0);
  for (const url of unreadAreas) {
    const target = to.get(url) ?? "";
    assert.ok(target.startsWith("/service-areas/"), url);
    assert.ok(!to.has(target), `${url} redirects twice`);
  }
});
