import { MapPinned, ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { routes } from "@/data/routes";

export function RoutesSection() {
  return (
    <Section id="routes">
      <Container>
        <SectionTitle eyebrow="Popular routes" title="Trusted routes across the region" description="Choose from premium destinations that our travelers book most frequently." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {routes.map((route) => (
            <div key={route.id} className="rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-3 text-sky-700">
                <MapPinned className="size-5" />
                <p className="text-sm font-semibold uppercase tracking-[0.25em]">{route.origin}</p>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{route.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {route.origin} to {route.destination} in {route.estimatedTime}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm text-slate-600">
                {route.highlights.map((highlight) => (
                  <span key={highlight} className="rounded-full bg-slate-100 px-3 py-1">
                    {highlight}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-900">{route.priceHint}</span>
                <a href="#booking" className="inline-flex items-center gap-2 font-semibold text-sky-700">
                  Book now
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
