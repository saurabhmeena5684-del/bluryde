import type { Metadata } from "next";

import { SectionTitle } from "@/components/shared/section-title";
import { cancellationPageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { PageShell } from "@/components/pages/page-shell";

export const metadata: Metadata = buildPageMetadata("Cancellation and Refund", cancellationPageContent.description, "/cancellation-refund");

export default function CancellationRefundPage() {
  return (
    <PageShell
      badge="Policy"
      title={cancellationPageContent.title}
      description={cancellationPageContent.description}
      breadcrumb={[{ label: "Cancellation and Refund" }]}
      primaryCtaLabel="Contact support"
      primaryCtaHref="/contact"
      secondaryCtaLabel="View terms"
      secondaryCtaHref="/terms-and-conditions"
      internalLinks={cancellationPageContent.internalLinks}
    >
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Policy" title="How cancellations and refunds are handled" />
        <div className="mt-8 space-y-6">
          {cancellationPageContent.sections.map((section) => (
            <article key={section.title} className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-lg font-semibold text-slate-900">{section.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.content}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
