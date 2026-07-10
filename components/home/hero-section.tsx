"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { GradientBackground } from "@/components/shared/gradient-background";
import { heroContent } from "@/data/homepage";
import { company } from "@/data/company";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

export function HeroSection() {
  return (
    <GradientBackground className="relative overflow-hidden">
      <Container className="relative grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <Badge className="mb-6 rounded-full border-sky-200 bg-sky-50/80 px-4 py-1.5 text-[11px] tracking-[0.3em] text-sky-700">
            {heroContent.badge}
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl">
            {heroContent.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {heroContent.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppLink(company.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-sky-700 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(14,116,144,0.25)] transition hover:-translate-y-0.5 hover:bg-sky-800"
            >
              {heroContent.primaryCta}
              <ArrowRight className="ml-2 size-4" />
            </a>
            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50"
            >
              {heroContent.secondaryCta}
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {heroContent.stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm">
                <p className="text-xl font-semibold text-slate-900">{item.value}</p>
                <p className="mt-1 text-sm text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-400/20 via-sky-200/20 to-transparent blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-[0_30px_90px_rgba(15,76,129,0.16)] backdrop-blur-xl sm:p-6">
            <div className="rounded-[1.5rem] border border-slate-200/80 bg-[linear-gradient(135deg,_rgba(248,251,255,1)_0%,_rgba(235,245,255,1)_100%)] p-6">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-lg shadow-sky-600/20">
                    <Sparkles className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Luxury fleet ready</p>
                    <p className="text-sm text-slate-600">Premium rides with concierge support</p>
                  </div>
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                  24/7
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { title: "Airport transfer", description: "Flight-aware and stress-free" },
                  { title: "Outstation", description: "Comfort-first long-distance travel" },
                  { title: "Corporate", description: "Professional and polished" },
                  { title: "Verified cabs", description: "Trusted drivers and clean vehicles" },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm">
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </GradientBackground>
  );
}
