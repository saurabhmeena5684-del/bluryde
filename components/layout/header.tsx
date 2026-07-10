"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navigation } from "@/data/navigation";
import { company } from "@/data/company";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const headerClassName = isScrolled
    ? "sticky top-0 z-50 bg-white/90 shadow-[0_10px_35px_rgba(15,76,129,0.08)] backdrop-blur-xl transition-all duration-300"
    : "sticky top-0 z-50 bg-transparent transition-all duration-300";

  return (
    <header className={headerClassName}>
      <Container className="py-4 sm:py-5 lg:py-6">
        <div className="flex items-center justify-between rounded-full border border-slate-200/70 bg-white/80 px-3 py-3 shadow-[0_12px_40px_rgba(15,76,129,0.08)] backdrop-blur-xl sm:px-5 sm:py-3.5">
          <Link href="/" className="flex items-center gap-4">
            <Image
              src="/logos/HeaderLogo.png"
              alt="BluRyde logo"
              width={224}
              height={72}
              priority
              className="h-[72px] w-auto object-contain"
            />
            <div className="hidden md:block">
              <p className="text-sm font-semibold tracking-[0.24em] text-slate-900">{company.name}</p>
              <p className="text-xs text-slate-500">Premium taxi booking</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition hover:text-sky-700">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={buildWhatsAppLink(company.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-full border border-sky-200 bg-white/80 px-4 text-sm font-medium text-sky-700 transition hover:-translate-y-0.5 hover:bg-sky-50"
            >
              WhatsApp
            </a>
            <a
              href={buildWhatsAppLink(company.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-full bg-sky-700 px-4 text-sm font-medium text-white shadow-lg shadow-sky-700/20 transition hover:-translate-y-0.5 hover:bg-sky-800"
            >
              Book Now
              <ArrowUpRight className="ml-2 size-4" />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full p-2 text-slate-700 transition hover:bg-slate-100 md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-slate-950/55 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[85vw] max-w-sm flex-col border-l border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-base font-semibold text-slate-900">{company.name}</p>
                  <p className="text-sm text-slate-500">Book premium rides</p>
                </div>
                <button
                  type="button"
                  className="rounded-full p-2 text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-2">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                <a
                  href={buildWhatsAppLink(company.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex h-11 w-full items-center justify-center rounded-full bg-sky-700 px-4 text-sm font-medium text-white shadow-lg shadow-sky-700/20 transition hover:bg-sky-800"
                >
                  WhatsApp Booking
                </a>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
