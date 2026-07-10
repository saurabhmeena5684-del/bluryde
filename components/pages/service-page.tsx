import { SectionTitle } from "@/components/shared/section-title";
import { company } from "@/data/company";
import type { ServicePageContent } from "@/data/page-content";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

import { PageShell } from "./page-shell";

interface ServicePageProps {
  readonly content: ServicePageContent;
}

export function ServicePage({ content }: ServicePageProps) {
  return (
    <PageShell
      badge="Service"
      title={content.title}
      description={content.description}
      breadcrumb={[
        { label: "Services", href: "/services/local-taxi" },
        { label: content.title },
      ]}
      primaryCtaLabel="Book on WhatsApp"
      primaryCtaHref={buildWhatsAppLink(company.whatsappNumber, `Hello BluRyde, I would like to book a ${content.title.toLowerCase()} ride.`)}
      secondaryCtaLabel="See all services"
      secondaryCtaHref="/services/local-taxi"
      internalLinks={content.relatedLinks}
      faqItems={content.faq}
      faqTitle={`${content.title} FAQs`}
      faqDescription="Common questions about this service and how the booking process works."
      ctaTitle={`Reserve your ${content.title.toLowerCase()} ride`}
      ctaDescription="Share your trip details and we will confirm the best premium option for your schedule."
      ctaPrimaryLabel="Open WhatsApp"
      ctaPrimaryHref={buildWhatsAppLink(company.whatsappNumber, `Hello BluRyde, I would like to book a ${content.title.toLowerCase()} ride.`)}
      ctaSecondaryLabel="Explore all services"
      ctaSecondaryHref="/services/local-taxi"
    >
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Overview" title="Designed for comfort, timing, and confidence" description={content.overview} />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-lg font-semibold text-slate-900">Benefits</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              {content.benefits.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 size-2 rounded-full bg-sky-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-lg font-semibold text-slate-900">Why choose BluRyde</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              {content.whyChoose.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 size-2 rounded-full bg-sky-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Pricing" title="Transparent pricing guidance" description={content.pricingPlaceholder} />
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Booking process" title="How your ride is confirmed" />
        <ol className="mt-8 space-y-4">
          {content.bookingProcess.map((step, index) => (
            <li key={step} className="flex gap-3 rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-4 text-sm leading-7 text-slate-600">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sky-700 text-sm font-semibold text-white">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}
