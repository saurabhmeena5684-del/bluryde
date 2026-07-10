import type { Metadata } from "next";

import { servicePageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { ServicePage } from "@/components/pages/service-page";

const content = servicePageContent.find((page) => page.slug === "hourly-rental") as (typeof servicePageContent)[number];

if (!content) {
  throw new Error("Missing hourly rental content");
}

export const metadata: Metadata = buildPageMetadata(content.title, content.description, "/services/hourly-rental");

export default function HourlyRentalPage() {
  return <ServicePage content={content} />;
}
