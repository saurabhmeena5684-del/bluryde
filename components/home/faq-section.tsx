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
        <SectionTitle eyebrow="FAQ" title="Questions travelers often ask" description="Everything you need to know before booking your next premium ride." />
        <div className="mt-10 space-y-4">
          {faq.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="rounded-[1.25rem] border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-[0_14px_40px_rgba(15,76,129,0.08)]">
                <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setOpenId(isOpen ? null : item.id)}>
                  <span className="text-base font-semibold text-slate-900">{item.question}</span>
                  <ChevronDown className={`size-5 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen ? (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-sm leading-7 text-slate-600">
                    {item.answer}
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
