import type { Metadata } from "next";

import { servicePageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { ServicePage } from "@/components/pages/service-page";

const content = servicePageContent.find((page) => page.slug === "round-trip") as (typeof servicePageContent)[number];

if (!content) {
  throw new Error("Missing round trip content");
}

export const metadata: Metadata = buildPageMetadata(content.title, content.description, "/services/round-trip");

export default function RoundTripPage() {
  return <ServicePage content={content} />;
}
