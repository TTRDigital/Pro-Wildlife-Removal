import type { Metadata } from "next";
import { fixtureAddition } from "@/lib/page-addition-fixture";
import { AdditionPreview } from "./view";

/** Preview-only (TTR-4331): a test page addition on the raccoon removal page, in its own template. Not in the sitemap. */
export const metadata: Metadata = { title: "Page addition preview", robots: { index: false, follow: false } };

export default function Page() {
  return <AdditionPreview addition={fixtureAddition} />;
}
