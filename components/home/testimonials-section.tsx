"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionTitle } from "@/components/shared/section-title";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    if (isPaused || testimonials.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const handleSwipe = (direction: "left" | "right") => {
    setActiveIndex((current) => {
      if (direction === "left") {
        return (current + 1) % testimonials.length;
      }
      return (current - 1 + testimonials.length) % testimonials.length;
    });
  };

  const activeTestimonial = testimonials[activeIndex] ?? testimonials[0];

  return (
    <Section id="testimonials">
      <Container>
        <SectionTitle eyebrow="Testimonials" title="Trusted by travelers and professionals" description="Every booking is designed to feel calm, dependable, and easy." />
        <div className="mt-8 rounded-[2rem] border border-slate-200/80 bg-white/90 p-4 shadow-sm sm:p-6" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)} onTouchEnd={(event) => {
          if (touchStart === null) {
            return;
          }
          const endX = event.changedTouches[0]?.clientX ?? touchStart;
          if (endX - touchStart > 50) {
            handleSwipe("right");
          } else if (touchStart - endX > 50) {
            handleSwipe("left");
          }
          setTouchStart(null);
        }}>
          <motion.div key={activeTestimonial.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} className="rounded-[1.5rem] border border-slate-200/80 bg-slate-50/70 p-5 sm:p-7">
            <div className="flex gap-1 text-amber-500">
              {Array.from({ length: activeTestimonial.rating }).map((_, index) => (
                <Star key={`${activeTestimonial.id}-${index}`} className="size-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-lg leading-8 text-slate-700">“{activeTestimonial.quote}”</p>
            <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">{activeTestimonial.name}</p>
                <p className="text-sm text-slate-600">{activeTestimonial.role} · {activeTestimonial.company}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" aria-label="Previous testimonial" onClick={() => handleSwipe("right")} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-sky-300 hover:text-sky-700">
                  <ArrowLeft className="size-4" />
                </button>
                <button type="button" aria-label="Next testimonial" onClick={() => handleSwipe("left")} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-sky-300 hover:text-sky-700">
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
          <div className="mt-4 flex justify-center gap-2">
            {testimonials.map((testimonial, index) => (
              <button key={testimonial.id} type="button" onClick={() => setActiveIndex(index)} className={`h-2.5 rounded-full transition ${index === activeIndex ? "w-8 bg-sky-700" : "w-2.5 bg-slate-300"}`} aria-label={`View testimonial ${index + 1}`} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
