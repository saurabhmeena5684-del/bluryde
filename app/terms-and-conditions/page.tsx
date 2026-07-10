import type { Metadata } from "next";

import { SectionTitle } from "@/components/shared/section-title";
import { termsPageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { PageShell } from "@/components/pages/page-shell";

export const metadata: Metadata = buildPageMetadata("Terms and Conditions", termsPageContent.description, "/terms-and-conditions");

export default function TermsPage() {
  return (
    <PageShell
      badge="Legal"
      title={termsPageContent.title}
      description={termsPageContent.description}
      breadcrumb={[{ label: "Terms and Conditions" }]}
      primaryCtaLabel="Contact support"
      primaryCtaHref="/contact"
      secondaryCtaLabel="Read policy"
      secondaryCtaHref="/privacy-policy"
      internalLinks={termsPageContent.internalLinks}
    >
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Terms" title="The agreement behind every booking" />
        <div className="mt-8 space-y-6">
          {termsPageContent.sections.map((section) => (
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
