"use client";

import { motion } from "framer-motion";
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
        <SectionTitle eyebrow="Services" title="Reliable options for every trip" description="Choose a travel experience that fits your schedule, comfort level, and route." />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="group flex h-full flex-col rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,76,129,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600/10 to-sky-500/5 text-sky-700">
                    <Icon className="size-5" />
                  </div>
                  {service.popular ? <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700">Popular</span> : null}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{service.description}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-600">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-sky-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="#booking" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition group-hover:translate-x-1">
                  Learn more
                  <ArrowRight className="size-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
