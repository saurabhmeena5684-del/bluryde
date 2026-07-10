import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { heroContent } from "@/data/homepage";

export function StatsSection() {
  return (
    <Section>
      <Container>
        <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,76,129,0.08)] backdrop-blur-xl sm:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            {heroContent.stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-6 text-center">
                <p className="text-3xl font-semibold text-slate-900">{item.value}</p>
                <p className="mt-2 text-sm font-medium text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
