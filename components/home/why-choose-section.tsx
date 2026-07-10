import { Compass, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { whyChooseItems } from "@/data/homepage";

const iconMap = {
  premium: Sparkles,
  reliable: ShieldCheck,
  flexible: Compass,
  support: TrendingUp,
};

export function WhyChooseSection() {
  return (
    <Section id="why-choose">
      <Container>
        <SectionTitle eyebrow="Why BluRyde" title="A premium experience built for comfort" description="Service that feels calm, refined, and dependable from the first message to the final drop-off." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {whyChooseItems.map((item, index) => {
            const Icon = iconMap[index === 0 ? "premium" : index === 1 ? "reliable" : index === 2 ? "flexible" : "support"];
            return (
              <div key={item.title} className="rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-sky-600/10 text-sky-700">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
