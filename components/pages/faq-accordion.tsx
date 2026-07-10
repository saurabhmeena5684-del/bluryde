import type { FAQ } from "@/types";

interface FAQAccordionProps {
  readonly items: readonly FAQ[];
  readonly title?: string;
  readonly description?: string;
}

export function FAQAccordion({ items, title = "Frequently asked questions", description }: FAQAccordionProps) {
  return (
    <section aria-labelledby="faq-heading" className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">FAQ</p>
        <h3 id="faq-heading" className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
          {title}
        </h3>
        {description ? <p className="mt-3 text-base leading-7 text-slate-600">{description}</p> : null}
      </div>

      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <details key={item.id} className="group rounded-[1.25rem] border border-slate-200 bg-slate-50/70 p-4">
            <summary className="cursor-pointer list-none text-left text-base font-semibold text-slate-900">
              <span className="flex items-center justify-between gap-4">
                <span>{item.question}</span>
                <span className="text-xl text-sky-700 transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
