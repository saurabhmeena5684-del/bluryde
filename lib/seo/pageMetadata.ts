import type { Metadata } from "next";

import { company } from "@/data/company";
import { siteConfig } from "@/lib/config/siteConfig";

export function buildPageMetadata(title: string, description: string, path = "/"): Metadata {
  const canonical = `https://${company.domain}${path}`;

  return {
    title: `${title} | ${siteConfig.name}`,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [{ url: "/logos/HeaderLogo.png", alt: "BluRyde brand logo" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [{ url: "/logos/HeaderLogo.png", alt: "BluRyde brand logo" }],
    },
  };
}
