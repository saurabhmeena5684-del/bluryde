import type { Metadata } from "next";

import { servicePageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { ServicePage } from "@/components/pages/service-page";

const content = servicePageContent.find((page) => page.slug === "corporate") as (typeof servicePageContent)[number];

if (!content) {
  throw new Error("Missing corporate content");
}

export const metadata: Metadata = buildPageMetadata(content.title, content.description, "/services/corporate");

export default function CorporatePage() {
  return <ServicePage content={content} />;
}
