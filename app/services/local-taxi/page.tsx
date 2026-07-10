import type { Metadata } from "next";

import { servicePageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { ServicePage } from "@/components/pages/service-page";

const content = servicePageContent.find((page) => page.slug === "local-taxi") as (typeof servicePageContent)[number];

if (!content) {
  throw new Error("Missing local taxi content");
}

export const metadata: Metadata = buildPageMetadata(content.title, content.description, "/services/local-taxi");

export default function LocalTaxiPage() {
  return <ServicePage content={content} />;
}
