import Link from "next/link";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { finalCtaContent } from "@/data/homepage";
import { company } from "@/data/company";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

export function FinalCtaSection() {
  return (
    <Section>
      <Container>
        <div className="rounded-[2rem] border border-sky-200/80 bg-[linear-gradient(135deg,_rgba(15,76,129,1)_0%,_rgba(74,144,226,1)_100%)] p-6 text-white shadow-[0_24px_70px_rgba(15,76,129,0.22)] sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100">{company.name}</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{finalCtaContent.title}</h2>
            <p className="mt-3 text-base leading-8 text-sky-50">{finalCtaContent.description}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={buildWhatsAppLink(company.whatsappNumber)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-sky-700 transition hover:bg-slate-100">
                {finalCtaContent.ctaLabel}
              </a>
              <Link href="#booking" className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                View booking form
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
