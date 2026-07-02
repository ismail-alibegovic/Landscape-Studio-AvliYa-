"use client";

import { useLanguage } from "@/lib/i18n/language-context";
import { type Locale } from "@/lib/i18n/translations";

interface LanguageToggleProps {
  /** "light" = white text (for dark/transparent backgrounds like hero header)
   *  "dark" = foreground text (for light backgrounds) */
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Bilingual EN / BS toggle — styled to match the header's elegant
 * thin-uppercase-tracked-text aesthetic (same as "Contact us" / "Menu").
 *
 * Layout: `EN / BS` with a thin separator. The active language has full
 * opacity + an animated underline (link-underline); the inactive one is
 * faded and reveals the underline on hover. No pill backgrounds.
 */
export function LanguageToggle({
  variant = "dark",
  className = "",
}: LanguageToggleProps) {
  const { locale, setLocale } = useLanguage();

  const activeColor = variant === "light" ? "text-white" : "text-foreground";
  const inactiveColor = variant === "light" ? "text-white/45" : "text-muted-foreground/60";
  const separatorColor = variant === "light" ? "text-white/30" : "text-foreground/25";

  const locales: Locale[] = ["en", "bs"];

  return (
    <div
      className={`inline-flex items-center text-xs lg:text-sm font-medium tracking-wide uppercase ${activeColor} ${className}`}
      role="group"
      aria-label="Language selector"
    >
      {locales.map((l, i) => {
        const isActive = locale === l;
        return (
          <span key={l} className="inline-flex items-center">
            {i > 0 && (
              <span className={`mx-1.5 select-none ${separatorColor}`} aria-hidden>
                /
              </span>
            )}
            <button
              onClick={() => setLocale(l)}
              className={`link-underline transition-colors duration-300 ${
                isActive ? activeColor : inactiveColor
              } hover:${activeColor}`}
              aria-pressed={isActive}
              aria-label={`Switch to ${l === "en" ? "English" : "Bosanski"}`}
            >
              {l.toUpperCase()}
            </button>
          </span>
        );
      })}
    </div>
  );
}
