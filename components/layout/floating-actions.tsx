"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircleMore } from "lucide-react";
import { useEffect, useState } from "react";

import { company } from "@/data/company";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-[80] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isVisible ? (
          <motion.a
            href="#top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="flex size-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:text-sky-700"
            aria-label="Scroll to top"
          >
            <ArrowUp className="size-5" />
          </motion.a>
        ) : null}
      </AnimatePresence>

      <a
        href={buildWhatsAppLink(company.whatsappNumber)}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-3 rounded-full bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-600/25 transition hover:-translate-y-0.5 hover:bg-sky-700"
      >
        <MessageCircleMore className="size-5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
