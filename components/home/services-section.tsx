import { ArrowRight, Compass, Plane, ShieldCheck, Sparkles } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { services } from "@/data/services";

const iconMap: Record<string, typeof Compass> = {
  plane: Plane,
  compass: Compass,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

export function ServicesSection() {
  return (
    <Section id="services">
      <Container>
        <SectionTitle eyebrow="Premium services" title="Popular services for modern travel" description="Choose a premium ride experience that fits your trip and schedule." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return (
              <div key={service.id} className="group flex h-full flex-col rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,76,129,0.12)]">
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600/10 to-sky-500/5 text-sky-700">
                    <Icon className="size-5" />
                  </div>
                  {service.popular ? <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">Popular</span> : null}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-600">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-sky-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="#booking" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition group-hover:translate-x-1">
                  Learn more
                  <ArrowRight className="size-4" />
                </a>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
