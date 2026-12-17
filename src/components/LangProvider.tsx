"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { isLang, LANGS, u, type Lang } from "@/lib/i18n";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; T: (key: string, vars?: Record<string, string | number>) => string };
const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {}, T: (k) => k });
const KEY = "lf_lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // English is the default. A visitor's choice is remembered on their device.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = LANGS.find((l) => l.code === lang)?.html ?? "en";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch {}
  }, []);
  const value = useMemo<Ctx>(() => ({ lang, setLang, T: (key, vars) => u(lang, key, vars) }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Compact EN | አማ | OR selector shown at the top of every page. */
export function LangSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, T } = useLang();
  return (
    <div role="group" aria-label={T("nav.language")} className={`flex items-center ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.html}
          title={l.name}
          aria-label={l.name}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={`lf-focus flex h-11 min-w-[2.4rem] items-center justify-center px-1.5 text-[11px] tracking-[0.12em] transition-colors sm:min-w-[2.6rem] ${lang === l.code ? "text-[#ecd9a8] underline decoration-[#c9a66b] decoration-1 underline-offset-[10px]" : "text-[#f6efe3]/55 hover:text-[#ecd9a8]"}`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
