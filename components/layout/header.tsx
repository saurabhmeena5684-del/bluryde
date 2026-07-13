"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Container } from "@/components/shared/container";
import { navigation } from "@/data/navigation";
import { company } from "@/data/company";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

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
    ? "sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 shadow-[0_10px_30px_rgba(15,76,129,0.08)] backdrop-blur-xl transition-all duration-300"
    : "sticky top-0 z-50 bg-transparent transition-all duration-300";

  return (
    <header className={headerClassName}>
      <Container className="py-3 sm:py-4 lg:py-5">
        <div className="flex items-center justify-between rounded-full border border-slate-200/70 bg-white/80 px-2.5 py-2.5 shadow-[0_10px_30px_rgba(15,76,129,0.08)] backdrop-blur-xl sm:px-4 sm:py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logos/HeaderLogo.png"
              alt="BluRyde logo"
              width={224}
              height={72}
              priority
              className={`w-auto object-contain transition-all duration-300 ${isScrolled ? "h-[54px]" : "h-[64px]"}`}
            />
            <div className="hidden md:block">
              <p className="text-sm font-semibold tracking-[0.24em] text-slate-900">{company.name}</p>
              <p className="text-xs text-slate-500">Reliable taxi booking</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="relative text-sm font-medium text-slate-700 transition hover:text-sky-700 after:absolute after:bottom-[-6px] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-sky-700 after:transition-transform after:duration-300 hover:after:scale-x-100">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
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
                  <p className="text-sm text-slate-500">Book reliable rides</p>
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
