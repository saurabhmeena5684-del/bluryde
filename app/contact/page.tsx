import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { company } from "@/data/company";
import { contactPageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { PageShell } from "@/components/pages/page-shell";

export const metadata: Metadata = buildPageMetadata("Contact", contactPageContent.description, "/contact");

export default function ContactPage() {
  return (
    <PageShell
      badge="Contact"
      title={contactPageContent.title}
      description={contactPageContent.description}
      breadcrumb={[{ label: "Contact" }]}
      primaryCtaLabel="Chat on WhatsApp"
      primaryCtaHref={company.whatsappLink}
      secondaryCtaLabel="View FAQs"
      secondaryCtaHref="/faq"
      internalLinks={contactPageContent.internalLinks}
      faqItems={contactPageContent.faq}
      faqTitle="Questions before you book?"
      faqDescription="Here are the most common questions travelers ask before arranging a ride."
    >
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Contact details" title="Reach BluRyde through your preferred channel" />
        <div className="mt-8 grid gap-4">
          {contactPageContent.methods.map((method) => (
            <a key={method.label} href={method.href} target="_blank" rel="noreferrer" className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-4 transition hover:border-sky-200 hover:text-sky-700">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{method.label}</p>
              <p className="mt-2 text-base font-semibold text-slate-900">{method.value}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Contact form" title="Share your trip details" description="A quick message is all it takes to start planning your ride." />
        <form className="mt-8 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm text-slate-600">
              <span className="mb-2 block font-medium text-slate-900">Name</span>
              <input className="w-full rounded-[1rem] border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500" placeholder="Your name" />
            </label>
            <label className="text-sm text-slate-600">
              <span className="mb-2 block font-medium text-slate-900">Phone</span>
              <input className="w-full rounded-[1rem] border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500" placeholder="Phone number" />
            </label>
          </div>
          <label className="block text-sm text-slate-600">
            <span className="mb-2 block font-medium text-slate-900">Trip details</span>
            <textarea className="min-h-32 w-full rounded-[1rem] border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500" placeholder="Tell us about your pickup, destination, and timing" />
          </label>
          <button type="button" className="rounded-full bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">
            Send message
          </button>
        </form>
      </section>

      <Section>
        <Container>
          <div className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
            <SectionTitle eyebrow="Business hours" title="We are available whenever you need us" />
            <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-600">
              {contactPageContent.hours.map((hour) => (
                <li key={hour} className="rounded-[1rem] border border-slate-200 bg-slate-50/70 p-4">{hour}</li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
