"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPinned } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { routes } from "@/data/routes";

export function RoutesSection() {
  return (
    <Section id="routes">
      <Container>
        <SectionTitle eyebrow="Popular routes" title="Trusted routes across the region" description="Choose from the destinations our travelers book most often." />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {routes.map((route, index) => (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className="rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center gap-3 text-sky-700">
                <MapPinned className="size-5" />
                <p className="text-sm font-semibold uppercase tracking-[0.25em]">{route.origin}</p>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{route.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {route.origin} to {route.destination} in {route.estimatedTime}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
                {route.highlights.map((highlight) => (
                  <span key={highlight} className="rounded-full bg-slate-100 px-3 py-1">
                    {highlight}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-900">{route.priceHint}</span>
                <a href="#booking" className="inline-flex items-center gap-2 font-semibold text-sky-700">
                  Book now
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
