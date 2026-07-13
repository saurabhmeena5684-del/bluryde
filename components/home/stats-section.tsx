"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { heroContent } from "@/data/homepage";

function AnimatedCounter({ value }: { readonly value: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const match = value.match(/(\d+(?:\.\d+)?)(k)?/i);
    if (!match) {
      setDisplayValue(0);
      return;
    }

    const numericValue = Number(match[1]);
    const multiplier = match[2] ? 1000 : 1;
    const target = numericValue * multiplier;
    let start = 0;
    const duration = 1200;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const current = Math.round(target * progress);
      setDisplayValue(current);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span>
      {displayValue.toLocaleString()}
      {value.includes("+") ? "+" : value.includes("k") ? "k" : ""}
    </span>
  );
}

export function StatsSection() {
  return (
    <Section>
      <Container>
        <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,76,129,0.08)] backdrop-blur-xl sm:p-7">
          <div className="grid gap-3 md:grid-cols-3">
            {heroContent.stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.06, duration: 0.3 }}
                className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-5 text-center"
              >
                <p className="text-3xl font-semibold text-slate-900">
                  <AnimatedCounter value={item.value} />
                </p>
                <p className="mt-2 text-sm font-medium text-slate-600">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
