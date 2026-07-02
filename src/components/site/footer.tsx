"use client";

import { ArrowUpRight } from "lucide-react";
import { useT } from "@/lib/i18n/language-context";

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/avliya_landscape_studio" },
  { label: "Facebook", href: "https://www.facebook.com/landscapestudioavliya" },
];

export function Footer() {
  const t = useT();

  const footerNav = [
    { label: t.nav.studio, href: "#studio" },
    { label: t.nav.philosophy, href: "#philosophy" },
    { label: t.nav.process, href: "#process" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="bg-[#2a201d] text-secondary pt-20 lg:pt-28 pb-10">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="border-b border-secondary/15 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-secondary/50 mb-6">{t.footer.eyebrow}</p>
              <h2 className="font-serif font-light text-secondary leading-[0.85] tracking-tight text-[15vw] lg:text-[12vw] xl:text-[180px]">
                {t.footer.wordmark}
              </h2>
            </div>
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 text-secondary link-underline text-lg"
              >
                <span>{t.footer.startProject}</span>
                <ArrowUpRight
                  className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                  strokeWidth={1.3}
                />
              </a>
              <p className="text-secondary/60 text-sm leading-relaxed max-w-xs">
                {t.footer.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14 lg:py-20">
          <div className="lg:col-span-3">
            <p className="eyebrow text-secondary/50 mb-5">{t.footer.navLabel}</p>
            <ul className="space-y-3">
              {footerNav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-secondary/85 hover:text-secondary text-sm link-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-secondary/50 mb-5">{t.footer.followLabel}</p>
            <ul className="space-y-3">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-secondary/85 hover:text-secondary text-sm link-underline"
                  >
                    {s.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" strokeWidth={1.4} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-secondary/50 mb-5">{t.footer.contactLabel}</p>
            <a
              href="mailto:mirna.krpo.la@gmail.com"
              className="block text-secondary/85 hover:text-secondary text-sm link-underline break-all mb-3"
            >
              mirna.krpo.la@gmail.com
            </a>
            <p className="text-secondary/60 text-sm leading-relaxed whitespace-pre-line">
              {t.footer.locationValue}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-secondary/50 mb-5">{t.footer.studioLeadLabel}</p>
            <p className="text-secondary text-sm font-serif text-lg">{t.footer.studioLeadName}</p>
            <p className="text-secondary/60 text-sm mt-1 whitespace-pre-line">
              {t.footer.studioLeadRole1}
              <br />
              {t.footer.studioLeadRole2}
            </p>
          </div>
        </div>

        <div className="border-t border-secondary/15 pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-secondary/50">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-secondary link-underline">
              {t.footer.privacy}
            </a>
            <a href="#" className="hover:text-secondary link-underline">
              {t.footer.terms}
            </a>
            <p className="text-secondary/40">{t.footer.designedIn}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
