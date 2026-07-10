import Link from "next/link";
import { ArrowRight, Home, MessageCircleMore } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Divider } from "@/components/shared/divider";
import { Section } from "@/components/shared/section";
import { company } from "@/data/company";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";
import type { FAQ } from "@/types";

import { FAQAccordion } from "./faq-accordion";

interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

interface PageShellProps {
  readonly badge?: string;
  readonly title: string;
  readonly description: string;
  readonly breadcrumb?: readonly BreadcrumbItem[];
  readonly primaryCtaLabel?: string;
  readonly primaryCtaHref?: string;
  readonly secondaryCtaLabel?: string;
  readonly secondaryCtaHref?: string;
  readonly internalLinks?: readonly { label: string; href: string }[];
  readonly children: React.ReactNode;
  readonly faqItems?: readonly FAQ[];
  readonly faqTitle?: string;
  readonly faqDescription?: string;
  readonly ctaTitle?: string;
  readonly ctaDescription?: string;
  readonly ctaPrimaryLabel?: string;
  readonly ctaPrimaryHref?: string;
  readonly ctaSecondaryLabel?: string;
  readonly ctaSecondaryHref?: string;
}

export function PageShell({
  badge,
  title,
  description,
  breadcrumb,
  primaryCtaLabel = "Book now",
  primaryCtaHref = buildWhatsAppLink(company.whatsappNumber),
  secondaryCtaLabel = "View services",
  secondaryCtaHref = "/services/local-taxi",
  internalLinks,
  children,
  faqItems,
  faqTitle,
  faqDescription,
  ctaTitle = "Ready for a premium ride?",
  ctaDescription = "Let’s plan your next trip with a calm, punctual, and premium experience.",
  ctaPrimaryLabel = "Book on WhatsApp",
  ctaPrimaryHref = buildWhatsAppLink(company.whatsappNumber),
  ctaSecondaryLabel = "Explore services",
  ctaSecondaryHref = "/services/local-taxi",
}: PageShellProps) {
  return (
    <main className="min-h-screen">
      <Section className="pb-8 pt-8 sm:pb-10 sm:pt-10 lg:pb-12 lg:pt-12">
        <Container>
          {breadcrumb ? (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <Link href="/" className="inline-flex items-center gap-2 transition hover:text-sky-700">
                <Home className="size-4" />
                Home
              </Link>
              {breadcrumb.map((item, index) => (
                <div key={`${item.label}-${index}`} className="flex items-center gap-2">
                  <span>/</span>
                  {item.href ? (
                    <Link href={item.href} className="transition hover:text-sky-700">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-slate-900">{item.label}</span>
                  )}
                </div>
              ))}
            </nav>
          ) : null}

          <div className="mt-8 rounded-[2rem] border border-slate-200/80 bg-white/90 p-8 shadow-[0_25px_80px_rgba(15,76,129,0.09)] sm:p-10 lg:p-12">
            <div className="max-w-3xl">
              {badge ? (
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">{badge}</p>
              ) : null}
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={primaryCtaHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-sky-700 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(14,116,144,0.25)] transition hover:-translate-y-0.5 hover:bg-sky-800"
              >
                {primaryCtaLabel}
                <MessageCircleMore className="ml-2 size-4" />
              </a>
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-white"
              >
                {secondaryCtaLabel}
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-0">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">{children}</div>
            {internalLinks ? (
              <aside className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-900">Explore more</h2>
                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  {internalLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 transition hover:border-sky-200 hover:text-sky-700">
                        <span>{link.label}</span>
                        <ArrowRight className="size-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </div>
        </Container>
      </Section>

      {faqItems ? (
        <Section>
          <Container>
            <FAQAccordion items={faqItems} title={faqTitle} description={faqDescription} />
          </Container>
        </Section>
      ) : null}

      <Section className="pt-0">
        <Container>
          <div className="rounded-[2rem] border border-sky-200/80 bg-[linear-gradient(135deg,_rgba(15,76,129,1)_0%,_rgba(74,144,226,1)_100%)] p-8 text-white shadow-[0_30px_90px_rgba(15,76,129,0.16)] sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-100">Next step</p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{ctaTitle}</h2>
              <p className="mt-4 text-base leading-7 text-sky-50">{ctaDescription}</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={ctaPrimaryHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-sky-800 transition hover:-translate-y-0.5"
              >
                {ctaPrimaryLabel}
              </a>
              <Link
                href={ctaSecondaryHref}
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {ctaSecondaryLabel}
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
