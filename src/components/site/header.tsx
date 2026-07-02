"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useT } from "@/lib/i18n/language-context";
import { LanguageToggle } from "./language-toggle";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/avliya_landscape_studio" },
  { label: "Facebook", href: "https://www.facebook.com/landscapestudioavliya" },
];

export function Header() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.studio, href: "#studio" },
    { label: t.nav.philosophy, href: "#philosophy" },
    { label: t.nav.process, href: "#process" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const headerColor = scrolled ? "text-foreground" : "text-white";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/85 backdrop-blur-md py-4 border-b border-border/40"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 flex items-center justify-between">
          <a
            href="#top"
            className={`font-serif text-xl lg:text-2xl tracking-tight transition-colors ${headerColor}`}
          >
            Avliya
            <span className="text-[0.65em] align-super ml-1 opacity-70">®</span>
          </a>

          <div className="flex items-center gap-3 lg:gap-5">
            <LanguageToggle variant={scrolled ? "dark" : "light"} />
            <a
              href="#contact"
              className={`hidden md:inline-flex items-center text-xs lg:text-sm font-medium tracking-wide uppercase link-underline transition-colors ${headerColor}`}
            >
              {t.header.contactUs}
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className={`inline-flex items-center gap-2 text-xs lg:text-sm font-medium tracking-wide uppercase transition-colors ${headerColor}`}
              aria-label={t.header.openMenu}
            >
              <span>{t.header.menu}</span>
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-background"
          >
            <div className="absolute inset-0 flex flex-col">
              <div className="flex items-center justify-between px-6 lg:px-10 py-6">
                <span className="font-serif text-xl lg:text-2xl text-foreground">
                  Avliya
                  <span className="text-[0.65em] align-super ml-1 opacity-70">®</span>
                </span>
                <div className="flex items-center gap-5">
                  <LanguageToggle variant="dark" />
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-2 text-xs lg:text-sm font-medium tracking-wide uppercase text-foreground"
                    aria-label={t.header.closeMenu}
                  >
                    <span>{t.header.close}</span>
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <nav className="flex-1 flex flex-col lg:flex-row">
                <div className="flex-1 flex flex-col justify-center px-6 lg:px-20 py-10 lg:py-0">
                  <ul className="space-y-1 lg:space-y-2">
                    {navLinks.map((link, i) => (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
                      >
                        <a
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-baseline gap-4 lg:gap-6 py-1"
                        >
                          <span className="eyebrow text-muted-foreground/60 tabular-nums">
                            0{i + 1}
                          </span>
                          <span className="heading-l text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                            {link.label}
                          </span>
                          <ArrowUpRight
                            className="w-5 h-5 lg:w-7 lg:h-7 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                            strokeWidth={1.2}
                          />
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <motion.aside
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="lg:w-[340px] border-t lg:border-t-0 lg:border-l border-border/50 p-6 lg:p-10 flex flex-col justify-between gap-10"
                >
                  <div>
                    <p className="eyebrow text-muted-foreground/70 mb-4">{t.header.contactLabel}</p>
                    <a
                      href="mailto:mirna.krpo.la@gmail.com"
                      className="font-serif text-lg lg:text-xl text-foreground link-underline"
                    >
                      mirna.krpo.la@gmail.com
                    </a>
                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {t.header.locationShort}
                    </p>
                  </div>

                  <div>
                    <p className="eyebrow text-muted-foreground/70 mb-4">{t.header.followLabel}</p>
                    <ul className="space-y-2">
                      {SOCIAL_LINKS.map((s) => (
                        <li key={s.label}>
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 text-base text-foreground link-underline"
                          >
                            {s.label}
                            <ArrowUpRight
                              className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity"
                              strokeWidth={1.4}
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-xs text-muted-foreground/60">
                    <p>© {new Date().getFullYear()} Avliya Landscape Studio</p>
                    <p className="mt-1">{t.header.footerTagline}</p>
                  </div>
                </motion.aside>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
