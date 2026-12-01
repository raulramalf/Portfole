import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { UI } from "./ui";

const STORAGE_KEY = "lang";
const SUPPORTED = ["es", "en"];

const LanguageContext = createContext(null);

// Idioma inicial: el elegido antes por la persona; si no, el del navegador (inglés para cualquier idioma que no sea español).
function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* localStorage no disponible */
  }
  const nav = (typeof navigator !== "undefined" && navigator.language) || "es";
  return nav.toLowerCase().startsWith("es") ? "es" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLang);

  const setLang = useCallback((l) => {
    if (SUPPORTED.includes(l)) setLangState(l);
  }, []);

  useEffect(() => {
    const ui = UI[lang];
    document.documentElement.lang = lang;
    document.title = ui.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", ui.meta.description);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignorado */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, ui: UI[lang] }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang debe usarse dentro de <LanguageProvider>");
  return ctx;
}
