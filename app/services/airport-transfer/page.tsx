import type { Metadata } from "next";

import { servicePageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { ServicePage } from "@/components/pages/service-page";

const content = servicePageContent.find((page) => page.slug === "airport-transfer") as (typeof servicePageContent)[number];

if (!content) {
  throw new Error("Missing airport transfer content");
}

export const metadata: Metadata = buildPageMetadata(content.title, content.description, "/services/airport-transfer");

export default function AirportTransferPage() {
  return <ServicePage content={content} />;
}
