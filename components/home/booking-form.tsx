"use client";

import { motion } from "framer-motion";
import { CalendarDays, Clock3, MapPin, Phone, UserRound } from "lucide-react";
import { useMemo, useState } from "react";

import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { Container } from "@/components/shared/container";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

const serviceOptions = services.map((service) => service.title);

export function BookingForm() {
  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    date: "",
    time: "",
    service: serviceOptions[0] ?? "Airport Transfers",
    name: "",
    phone: "",
  });

  const whatsappLink = useMemo(() => {
    const body = [
      `Pickup: ${form.pickup || "Not specified"}`,
      `Drop: ${form.drop || "Not specified"}`,
      `Date: ${form.date || "Not specified"}`,
      `Time: ${form.time || "Not specified"}`,
      `Service: ${form.service}`,
      `Name: ${form.name || "Not specified"}`,
      `Phone: ${form.phone || "Not specified"}`,
    ].join("\n");

    return buildWhatsAppLink(company.whatsappNumber, `Hello BluRyde, I want to book a ride.\n\n${body}`);
  }, [form]);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <Section id="booking">
      <Container>
        <div className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_30px_90px_rgba(15,76,129,0.12)] backdrop-blur-xl sm:p-8 lg:p-10">
          <SectionTitle eyebrow="Quick booking" title="Reserve your premium ride" description="Share a few trip details and our team will confirm everything through WhatsApp." />
          <motion.form initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mt-8 grid gap-4 lg:grid-cols-2">
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-700 shadow-sm transition focus-within:border-sky-500 focus-within:bg-white">
              <MapPin className="size-4 text-sky-700" />
              <input value={form.pickup} onChange={(event) => updateField("pickup", event.target.value)} placeholder="Pickup location" className="w-full border-none bg-transparent text-slate-900 outline-none placeholder:text-slate-400" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-700 shadow-sm transition focus-within:border-sky-500 focus-within:bg-white">
              <MapPin className="size-4 text-sky-700" />
              <input value={form.drop} onChange={(event) => updateField("drop", event.target.value)} placeholder="Drop location" className="w-full border-none bg-transparent text-slate-900 outline-none placeholder:text-slate-400" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-700 shadow-sm transition focus-within:border-sky-500 focus-within:bg-white">
              <CalendarDays className="size-4 text-sky-700" />
              <input type="date" value={form.date} onChange={(event) => updateField("date", event.target.value)} className="w-full border-none bg-transparent text-slate-900 outline-none" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-700 shadow-sm transition focus-within:border-sky-500 focus-within:bg-white">
              <Clock3 className="size-4 text-sky-700" />
              <input type="time" value={form.time} onChange={(event) => updateField("time", event.target.value)} className="w-full border-none bg-transparent text-slate-900 outline-none" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-700 shadow-sm transition focus-within:border-sky-500 focus-within:bg-white">
              <UserRound className="size-4 text-sky-700" />
              <select value={form.service} onChange={(event) => updateField("service", event.target.value)} className="w-full border-none bg-transparent text-slate-900 outline-none">
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-700 shadow-sm transition focus-within:border-sky-500 focus-within:bg-white">
              <Phone className="size-4 text-sky-700" />
              <input value={form.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="Phone number" className="w-full border-none bg-transparent text-slate-900 outline-none placeholder:text-slate-400" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm text-slate-700 shadow-sm transition focus-within:border-sky-500 focus-within:bg-white lg:col-span-2">
              <UserRound className="size-4 text-sky-700" />
              <input value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Your name" className="w-full border-none bg-transparent text-slate-900 outline-none placeholder:text-slate-400" />
            </label>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-sky-700 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(14,116,144,0.25)] transition hover:-translate-y-0.5 hover:bg-sky-800 lg:col-span-2">
              Book Now
            </a>
          </motion.form>
        </div>
      </Container>
    </Section>
  );
}
