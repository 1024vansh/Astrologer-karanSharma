"use client";

/**
 * Hindi / English language system.
 *
 * - Chosen language localStorage mein save hoti hai, isliye page reload ya
 *   doosre page (jaise /privacy) par bhi wahi language rehti hai.
 * - Server par hamesha default (Hindi) render hota hai; browser mein saved
 *   language turant laga di jaati hai (useSyncExternalStore).
 * - <html lang="..."> bhi saath mein update hota hai.
 */

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import { site, type L, type Lang } from "@/config/site";

const STORAGE_KEY = "site-lang";
const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "en" || v === "hi" ? v : site.defaultLang;
  } catch {
    return site.defaultLang;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (text: L) => string };
const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => site.defaultLang);

  const setLang = useCallback((l: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* private mode: language sirf is page view ke liye badlegi */
    }
    listeners.forEach((cb) => cb());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((text: L) => text[lang], [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

/** Kisi bhi component mein: const { t, lang } = useLang(); t(site.hero.headline) */
export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
