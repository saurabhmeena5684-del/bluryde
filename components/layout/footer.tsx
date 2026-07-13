import Link from "next/link";

import { Container } from "@/components/shared/container";
import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { social } from "@/data/social";
import { buildWhatsAppLink } from "@/lib/constants/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <Container className="py-8 sm:py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">{company.name}</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">{company.tagline}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{company.description}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Quick links</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:text-sky-700">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Services</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {services.slice(0, 4).map((service) => (
                  <li key={service.id}>{service.title}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Contact</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <a href={buildWhatsAppLink(contact.whatsapp)} target="_blank" rel="noreferrer" className="transition hover:text-sky-700">
                    {contact.whatsapp}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="transition hover:text-sky-700">
                    {contact.email}
                  </a>
                </li>
                <li>{contact.address}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            {social.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="transition hover:text-sky-700">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
