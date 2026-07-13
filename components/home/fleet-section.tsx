"use client";

import { motion } from "framer-motion";
import { Bus, CarFront, ShieldCheck, Sparkles } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { fleet } from "@/data/fleet";

const iconMap: Record<string, typeof CarFront> = {
  sedan: CarFront,
  suv: CarFront,
  tempo: Bus,
};

export function FleetSection() {
  return (
    <Section id="fleet">
      <Container>
        <SectionTitle eyebrow="Fleet" title="Comfortable vehicles for business and leisure" description="Choose from executive sedans, roomy SUVs, and spacious vans for every trip." />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {fleet.map((vehicle, index) => {
            const Icon = iconMap[vehicle.id] ?? Sparkles;
            return (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,76,129,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600/10 to-sky-500/5 text-sky-700">
                    <Icon className="size-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">{vehicle.badge}</span>
                </div>
                <div className="mt-5 rounded-[1.25rem] border border-slate-200/80 bg-[linear-gradient(135deg,_rgba(248,251,255,1)_0%,_rgba(235,245,255,1)_100%)] p-4">
                  <div className="h-24 rounded-[1rem] border border-dashed border-sky-200 bg-white/80" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{vehicle.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{vehicle.description}</p>
                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2"><ShieldCheck className="size-4 text-sky-700" /> {vehicle.capacity}</div>
                  <div className="flex items-center gap-2"><ShieldCheck className="size-4 text-sky-700" /> Luggage: {vehicle.features[0]}</div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">AC</p>
                    <p className="text-sm text-slate-600">Best for comfort</p>
                  </div>
                  <a href="#booking" className="inline-flex items-center rounded-full bg-sky-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-sky-800">
                    Book
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
