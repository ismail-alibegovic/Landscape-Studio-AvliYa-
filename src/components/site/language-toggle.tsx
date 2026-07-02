"use client";

import { useLanguage } from "@/lib/i18n/language-context";
import { type Locale } from "@/lib/i18n/translations";
import { motion } from "framer-motion";

interface LanguageToggleProps {
  /** "light" = white text (for dark/transparent backgrounds like hero header)
   *  "dark" = foreground text (for light backgrounds) */
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Bilingual EN / BS toggle.
 * Shows both language codes; the active one is highlighted with a
 * sliding pill background.
 */
export function LanguageToggle({
  variant = "dark",
  className = "",
}: LanguageToggleProps) {
  const { locale, setLocale } = useLanguage();

  const textColor = variant === "light" ? "text-white" : "text-foreground";
  const inactiveColor = variant === "light" ? "text-white/55" : "text-muted-foreground";

  const locales: Locale[] = ["en", "bs"];

  return (
    <div
      className={`relative inline-flex items-center gap-0.5 text-xs font-medium tracking-wide uppercase ${textColor} ${className}`}
      role="group"
      aria-label="Language selector"
    >
      {locales.map((l) => {
        const isActive = locale === l;
        return (
          <button
            key={l}
            onClick={() => setLocale(l)}
            className={`relative px-2 py-1 transition-colors duration-300 ${
              isActive ? textColor : inactiveColor
            } hover:${textColor}`}
            aria-pressed={isActive}
            aria-label={`Switch to ${l === "en" ? "English" : "Bosanski"}`}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-pill-${variant}`}
                className="absolute inset-0 rounded-full bg-current opacity-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{l.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
