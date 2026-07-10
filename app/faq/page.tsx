import type { Metadata } from "next";

import { SectionTitle } from "@/components/shared/section-title";
import { faqPageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { PageShell } from "@/components/pages/page-shell";

export const metadata: Metadata = buildPageMetadata("FAQ", faqPageContent.description, "/faq");

export default function FAQPage() {
  return (
    <PageShell
      badge="FAQ"
      title={faqPageContent.title}
      description={faqPageContent.description}
      breadcrumb={[{ label: "FAQ" }]}
      primaryCtaLabel="Book a ride"
      primaryCtaHref="/contact"
      secondaryCtaLabel="Contact support"
      secondaryCtaHref="/contact"
      internalLinks={faqPageContent.internalLinks}
    >
      <section className="space-y-8">
        {faqPageContent.categories.map((category) => (
          <div key={category.title} className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
            <SectionTitle eyebrow="Category" title={category.title} />
            <div className="mt-8 space-y-4">
              {category.items.map((item) => (
                <details key={item.id} className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-4">
                  <summary className="cursor-pointer list-none text-left text-base font-semibold text-slate-900">{item.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
