import { Star } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <Section id="testimonials">
      <Container>
        <SectionTitle eyebrow="Testimonials" title="Trusted by travelers and professionals" description="Every booking is designed to feel premium, calm, and dependable." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,76,129,0.10)]">
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star key={`${testimonial.id}-${index}`} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">“{testimonial.quote}”</p>
              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-600">{testimonial.role} · {testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
