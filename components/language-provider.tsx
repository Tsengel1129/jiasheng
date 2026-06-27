"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Lang, L } from "@/lib/content";

type Ctx = {
  lang: Lang;
  toggle: () => void;
  setLang: (l: Lang) => void;
  /** translate a { zh, en } pair with the active language */
  t: (pair: L) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Chinese is the default language.
  const [lang, setLang] = useState<Lang>("zh");

  // Reflect the active language on <html lang> for accessibility / SEO.
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const toggle = useCallback(
    () => setLang((p) => (p === "zh" ? "en" : "zh")),
    [],
  );

  const t = useCallback((pair: L) => pair[lang], [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggle, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within <LanguageProvider>");
  return ctx;
}
