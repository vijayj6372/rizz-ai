"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";
import { TRANSLATIONS, Translations } from "@/data/translations";

export type LanguageCode =
  | "en"
  | "zh"
  | "ja"
  | "pt"
  | "it"
  | "ru"
  | "fr"
  | "de"
  | "es"
  | "hi";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  countryCode: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸", countryCode: "us" },
  { code: "zh", name: "Mandarin Chinese", nativeName: "中文", flag: "🇨🇳", countryCode: "cn" },
  { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵", countryCode: "jp" },
  { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇧🇷", countryCode: "br" },
  { code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹", countryCode: "it" },
  { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺", countryCode: "ru" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", countryCode: "fr" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪", countryCode: "de" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", countryCode: "es" },
  { code: "hi", name: "Hinglish", nativeName: "Hinglish", flag: "🇮🇳", countryCode: "in" },
];

export const STORAGE_KEY = "rizz_app_language";
export const LANGUAGE_STORAGE_KEY = STORAGE_KEY;

const defaultLanguage: LanguageCode = "en";
const defaultOption: LanguageOption = LANGUAGES[0];
const defaultTranslations: Translations = TRANSLATIONS.en;

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  currentLanguageOption: LanguageOption;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  language: defaultLanguage,
  setLanguage: () => {},
  currentLanguageOption: defaultOption,
  t: defaultTranslations,
});

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("rizz_language_change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("rizz_language_change", callback);
  };
}

function getSnapshot(): LanguageCode {
  if (typeof window === "undefined") return defaultLanguage;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) {
      return saved as LanguageCode;
    }
  } catch {
    // Ignore localStorage errors
  }
  return defaultLanguage;
}

function getServerSnapshot(): LanguageCode {
  return defaultLanguage;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    if (!LANGUAGES.some((l) => l.code === lang)) return;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore errors
    }

    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("rizz_language_change"));
      window.dispatchEvent(
        new CustomEvent("languagechange", { detail: { language: lang } })
      );
    }
  }, []);

  const currentLanguageOption =
    LANGUAGES.find((l) => l.code === language) || defaultOption;

  const t: Translations = TRANSLATIONS[language] || defaultTranslations;

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, currentLanguageOption, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
