import type { Metadata } from "next";
import { emptyAddition } from "@/lib/page-addition-fixture";
import { AdditionPreview } from "../view";

/** Preview-only (TTR-4331): an addition with nothing approved in it. The raccoon removal page must look exactly as it is. */
export const metadata: Metadata = { title: "Page addition preview (empty)", robots: { index: false, follow: false } };

export default function Page() {
  return <AdditionPreview addition={emptyAddition} />;
}
