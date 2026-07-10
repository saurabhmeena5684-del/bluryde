import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { company } from "@/data/company";
import { aboutPageContent } from "@/data/page-content";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

import { PageShell } from "@/components/pages/page-shell";

export const metadata: Metadata = buildPageMetadata("About", aboutPageContent.description, "/about");

export default function AboutPage() {
  return (
    <PageShell
      badge="About"
      title={aboutPageContent.title}
      description={aboutPageContent.description}
      breadcrumb={[{ label: "About" }]}
      primaryCtaLabel="Book on WhatsApp"
      primaryCtaHref={company.whatsappLink}
      secondaryCtaLabel="Explore services"
      secondaryCtaHref="/services/local-taxi"
      internalLinks={aboutPageContent.internalLinks}
      ctaTitle={aboutPageContent.ctaTitle}
      ctaDescription={aboutPageContent.ctaDescription}
    >
      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Company story" title="A premium approach to everyday travel" description={aboutPageContent.story} />
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">Mission</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">{aboutPageContent.mission}</h3>
          </article>
          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">Vision</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">{aboutPageContent.vision}</h3>
          </article>
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Values" title="What defines the BluRyde experience" />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {aboutPageContent.values.map((value) => (
            <div key={value} className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-4 text-sm font-semibold text-slate-700">
              {value}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
        <SectionTitle eyebrow="Why BluRyde" title="Built for travelers who value calm and quality" />
        <div className="mt-8 grid gap-4">
          {aboutPageContent.whyChoose.map((item) => (
            <article key={item.title} className="rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <Section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPageContent.stats.map((stat) => (
              <div key={stat.id} className="rounded-[1.25rem] border border-slate-200 bg-white/80 p-5 shadow-sm">
                <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
