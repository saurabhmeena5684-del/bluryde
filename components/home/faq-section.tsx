"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { faq } from "@/data/faq";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faq[0]?.id ?? null);

  return (
    <Section id="faq">
      <Container>
        <SectionTitle eyebrow="FAQ" title="Questions travelers often ask" description="Everything you need to know before booking your next reliable ride." />
        <div className="mt-8 space-y-3">
          {faq.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="rounded-[1.25rem] border border-slate-200/80 bg-white p-4 shadow-sm transition hover:shadow-[0_14px_35px_rgba(15,76,129,0.08)]">
                <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setOpenId(isOpen ? null : item.id)}>
                  <span className="text-base font-semibold text-slate-900">{item.question}</span>
                  <ChevronDown className={`size-5 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen ? (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden text-sm leading-7 text-slate-600">
                    <p className="mt-3">{item.answer}</p>
                  </motion.div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
