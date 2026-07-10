import type { Metadata } from "next";

import { SectionTitle } from "@/components/shared/section-title";
import { tourPackagesPageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { PageShell } from "@/components/pages/page-shell";

export const metadata: Metadata = buildPageMetadata("Tour Packages", tourPackagesPageContent.description, "/tour-packages");

export default function TourPackagesPage() {
  return (
    <PageShell
      badge="Tours"
      title={tourPackagesPageContent.title}
      description={tourPackagesPageContent.description}
      breadcrumb={[{ label: "Tour Packages" }]}
      primaryCtaLabel="Plan your trip"
      primaryCtaHref="/contact"
      secondaryCtaLabel="View airport transfer"
      secondaryCtaHref="/services/airport-transfer"
      internalLinks={tourPackagesPageContent.internalLinks}
    >
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Overview" title="Flexible travel plans for premium getaways" description={tourPackagesPageContent.overview} />
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Packages" title="Tailored travel plans" />
        <div className="mt-8 grid gap-4">
          {tourPackagesPageContent.packages.map((pkg) => (
            <article key={pkg.id} className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">{pkg.title}</h3>
                <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">{pkg.priceLabel} {pkg.currency}{pkg.priceValue}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{pkg.description}</p>
              <p className="mt-3 text-sm font-medium text-slate-700">Best for: {pkg.bestFor}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
