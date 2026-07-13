import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SiteShell } from "@/components/layout/site-shell";
import { defaultMetadata } from "@/lib/seo/defaultMetadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "BluRyde | Reliable Taxi Booking",
  description:
    "Reliable taxi booking for airport transfers, business travel, and city mobility with WhatsApp-led booking.",
  icons: {
    icon: [{ url: "/logos/Favicon.png", type: "image/png" }],
    shortcut: "/logos/Favicon.png",
    apple: "/logos/Favicon.png",
  },
  openGraph: {
    ...defaultMetadata.openGraph,
    images: [{ url: "/logos/HeaderLogo.png", alt: "BluRyde brand logo" }],
  },
  twitter: {
    ...defaultMetadata.twitter,
    images: [{ url: "/logos/HeaderLogo.png", alt: "BluRyde brand logo" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-900">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
