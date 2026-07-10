// Default SEO metadata for BluRyde pages.

import { siteConfig } from "@/lib/config/siteConfig";

export const defaultMetadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  metadataBase: new URL(`https://${siteConfig.domain}`),
  alternates: {
    canonical: `https://${siteConfig.domain}`,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: `https://${siteConfig.domain}`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [{ url: "/logos/HeaderLogo.png", alt: "BluRyde brand logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/logos/HeaderLogo.png", alt: "BluRyde brand logo" }],
  },
} as const;
