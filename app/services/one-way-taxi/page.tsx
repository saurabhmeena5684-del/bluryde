import type { Metadata } from "next";

import { servicePageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { ServicePage } from "@/components/pages/service-page";

const content = servicePageContent.find((page) => page.slug === "one-way-taxi") as (typeof servicePageContent)[number];

if (!content) {
  throw new Error("Missing one-way taxi content");
}

export const metadata: Metadata = buildPageMetadata(content.title, content.description, "/services/one-way-taxi");

export default function OneWayTaxiPage() {
  return <ServicePage content={content} />;
}
