import type { Metadata } from "next";

import { servicePageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { ServicePage } from "@/components/pages/service-page";

const content = servicePageContent.find((page) => page.slug === "outstation") as (typeof servicePageContent)[number];

if (!content) {
  throw new Error("Missing outstation content");
}

export const metadata: Metadata = buildPageMetadata(content.title, content.description, "/services/outstation");

export default function OutstationPage() {
  return <ServicePage content={content} />;
}
