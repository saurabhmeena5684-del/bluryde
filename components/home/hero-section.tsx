"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Clock3, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { GradientBackground } from "@/components/shared/gradient-background";
import { heroContent } from "@/data/homepage";
import { company } from "@/data/company";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

const trustBadges = [
  "4.9/5 rated",
  "2.5k+ trusted rides",
  "WhatsApp booking",
];

const previewHighlights = [
  { title: "Airport pickup", description: "Flight-aware comfort" },
  { title: "Outstation", description: "Relaxed long routes" },
  { title: "Corporate", description: "Polished arrivals" },
  { title: "Group travel", description: "Spacious cabins" },
];

export function HeroSection() {
  return (
    <GradientBackground className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top_left,_rgba(14,116,144,0.18),_transparent_45%)]" />
      <div className="pointer-events-none absolute right-[-10%] top-10 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
      <Container className="relative grid gap-8 py-16 sm:py-20 lg:min-h-[80vh] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <Badge className="mb-4 rounded-full border-sky-200 bg-white/80 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-sky-700 shadow-sm">
            {heroContent.badge}
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl">
            {heroContent.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            {heroContent.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {trustBadges.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-2 text-sm text-slate-700 shadow-sm backdrop-blur">
                <BadgeCheck className="size-4 text-sky-700" />
                {badge}
              </span>
            ))}
          </div>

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
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/85 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50"
            >
              {heroContent.secondaryCta}
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {heroContent.stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm">
                <p className="text-xl font-semibold text-slate-900">{item.value}</p>
                <p className="mt-1 text-sm text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-400/25 via-sky-100/20 to-transparent blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-[0_25px_80px_rgba(15,76,129,0.16)] backdrop-blur-xl sm:p-5">
            <div className="rounded-[1.5rem] border border-slate-200/80 bg-[linear-gradient(135deg,_rgba(248,251,255,1)_0%,_rgba(235,245,255,1)_100%)] p-5">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 px-3 py-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-lg shadow-sky-600/20">
                    <Sparkles className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Book in minutes</p>
                    <p className="text-sm text-slate-600">Fast, calm and reliable</p>
                  </div>
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700">
                  24/7
                </span>
              </div>

              <div className="mt-4 rounded-[1.25rem] border border-slate-200/80 bg-slate-950/95 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Premium route planner</p>
                    <p className="mt-1 text-sm text-slate-400">Pickup and drop ready</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-sm text-slate-100">
                    <Star className="size-3.5 fill-current text-amber-400" />
                    4.9 / 5
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <MapPin className="size-4 text-sky-400" />
                      Pickup location
                    </div>
                    <p className="mt-2 text-sm font-medium text-white">Current location</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <ShieldCheck className="size-4 text-sky-400" />
                      Drop-off destination
                    </div>
                    <p className="mt-2 text-sm font-medium text-white">Google Places ready</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {previewHighlights.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-sm">
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 px-3 py-3 text-sm text-slate-600 shadow-sm">
                <div className="flex items-center gap-2">
                  <Clock3 className="size-4 text-sky-700" />
                  Fast booking confirmation
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <MapPin className="size-4 text-sky-700" />
                  {company.city}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </GradientBackground>
  );
}
