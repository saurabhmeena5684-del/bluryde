import { ArrowRight, Gift } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { packages } from "@/data/packages";

export function PackagesSection() {
  return (
    <Section id="packages">
      <Container>
        <SectionTitle eyebrow="Packages" title="Flexible packages for every journey" description="Choose from travel options tailored for airport transfers, city travel, and outstation plans." />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.id} className="rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-sky-600/10 text-sky-700">
                  <Gift className="size-5" />
                </div>
                {pkg.popular ? <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700">Popular</span> : null}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{pkg.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{pkg.description}</p>
              <div className="mt-5 text-3xl font-semibold text-slate-900">{pkg.priceLabel} {pkg.currency}{pkg.priceValue}</div>
              <p className="mt-2 text-sm text-slate-600">{pkg.bestFor}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2"><span className="size-2 rounded-full bg-sky-600" /> {item}</li>
                ))}
              </ul>
              <a href="#booking" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700">
                Book package
                <ArrowRight className="size-4" />
              </a>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
