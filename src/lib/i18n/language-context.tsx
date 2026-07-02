"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
  useSyncExternalStore,
} from "react";
import { translations, type Locale, type Translation } from "./translations";

const STORAGE_KEY = "avliya-locale";
const STORE_EVENT = "avliya-locale-change";

// --- External store for locale persistence ---
// Uses useSyncExternalStore so the locale is read synchronously on first
// client render (matching the server value "en"), then re-renders when
// localStorage or setLocale changes it. Avoids setState-in-effect warnings.

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

function getServerSnapshot(): string {
  return "";
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function detectBrowserLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const nav = window.navigator.language.toLowerCase();
  if (nav.startsWith("bs") || nav.startsWith("hr") || nav.startsWith("sr")) {
    return "bs";
  }
  return "en";
}

function resolveLocale(stored: string): Locale {
  if (stored === "en" || stored === "bs") return stored;
  return detectBrowserLocale();
}

interface LanguageContextValue {
  locale: Locale;
  t: Translation;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Read stored locale via external store (synchronous, no setState-in-effect)
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const locale: Locale = resolveLocale(stored);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    // Notify subscribers
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  const toggleLocale = useCallback(() => {
    const current = resolveLocale(getSnapshot());
    setLocale(current === "en" ? "bs" : "en");
  }, [setLocale]);

  const value: LanguageContextValue = {
    locale,
    t: translations[locale],
    setLocale,
    toggleLocale,
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

/** Convenience hook returning just the translation object */
export function useT(): Translation {
  return useLanguage().t;
}
