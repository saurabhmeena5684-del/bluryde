import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Home, MessageCircleMore } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { company } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata("Page not found", "The page you were looking for could not be found.", "/404");

export default function NotFound() {
  return (
    <main className="min-h-screen">
      <Section>
        <Container>
          <div className="overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white/90 shadow-[0_30px_90px_rgba(15,76,129,0.12)]">
            <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
              <div className="flex flex-col justify-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">404</p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">The page you are looking for is not here.</h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">It may have moved or never existed. Return home or book a ride directly through WhatsApp.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/" className="inline-flex items-center justify-center rounded-full bg-sky-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-800">
                    <Home className="mr-2 size-4" />
                    Back home
                  </Link>
                  <a href={company.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-white">
                    <MessageCircleMore className="mr-2 size-4" />
                    Book taxi
                  </a>
                </div>
              </div>
              <div className="rounded-[2rem] border border-slate-200/80 bg-[linear-gradient(135deg,_rgba(248,251,255,1)_0%,_rgba(235,245,255,1)_100%)] p-8">
                <div className="rounded-[1.5rem] border border-dashed border-sky-200 bg-white/80 p-6 text-center">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-sky-700 text-white shadow-lg shadow-sky-700/20">
                    <ArrowRight className="size-6" />
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold text-slate-900">Need help finding the right page?</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">Browse the services or contact the team directly for support.</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link href="/services/local-taxi" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Services</Link>
                    <Link href="/contact" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">Contact</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
