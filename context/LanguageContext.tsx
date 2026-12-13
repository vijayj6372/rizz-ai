"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LANGUAGES,
  extractLocaleFromPathname,
  formatMessage,
  getLanguageOption,
  localizePath,
  resolveLanguageCode,
  stripLocalePrefix,
  type LanguageCode,
  type LanguageOption,
} from "@/lib/i18n";
import { getMessages, type LocaleMessages } from "@/locales";

export type { LanguageCode, LanguageOption };
export {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LANGUAGES,
  formatMessage,
  getLanguageOption,
  localizePath,
  resolveLanguageCode,
  stripLocalePrefix,
};

export const STORAGE_KEY = LANGUAGE_STORAGE_KEY;

const ROUTE_SEO_KEYS: Array<[string, keyof LocaleMessages["seo"]["routes"]]> = [
  ["/", "home"],
  ["/upload-screenshot", "uploadScreenshot"],
  ["/pickup-line", "pickupLine"],
  ["/looksmaxing", "looksmaxing"],
  ["/looksmaxing/app", "looksmaxingApp"],
  ["/looksmaxing/onboarding", "looksmaxingOnboarding"],
  ["/looksmaxing/tips", "looksmaxingTips"],
  ["/couple-games", "coupleGames"],
  ["/lovetest", "lovetest"],
  ["/lovelife", "lovelife"],
  ["/firefun", "firefun"],
  ["/rate-my-crush", "rateMyCrush"],
  ["/roast-my-selfie", "roastMySelfie"],
  ["/hot-or-not", "hotOrNot"],
  ["/fun-features", "funFeatures"],
  ["/about", "about"],
  ["/contact", "contact"],
  ["/privacy", "privacy"],
  ["/terms", "terms"],
  ["/cookies", "cookies"],
];

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode | string) => void;
  currentLanguageOption: LanguageOption;
  messages: LocaleMessages;
  localizeHref: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  currentLanguageOption: LANGUAGES[0],
  messages: getMessages(DEFAULT_LANGUAGE),
  localizeHref: (path) => path,
});

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function readStoredLanguage(): LanguageCode | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (!raw) return null;
    return resolveLanguageCode(raw);
  } catch {
    return null;
  }
}

function syncDocumentSeo(pathname: string, messages: LocaleMessages) {
  if (typeof document === "undefined") return;
  const clean = stripLocalePrefix(pathname);
  const found = ROUTE_SEO_KEYS.find(([routePath]) => routePath === clean);
  if (found) {
    const seoEntry = messages.seo.routes[found[1]];
    if (seoEntry?.title) {
      document.title = seoEntry.title;
    }
    if (seoEntry?.description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", seoEntry.description);
      }
    }
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorageOrPop = (e?: Event) => {
    if (!e || e.type === "popstate" || (e instanceof StorageEvent && e.key === LANGUAGE_STORAGE_KEY)) {
      callback();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorageOrPop);
    window.addEventListener("popstate", onStorageOrPop);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorageOrPop);
      window.removeEventListener("popstate", onStorageOrPop);
    }
  };
}

export function LanguageProvider({
  children,
  initialLanguage = DEFAULT_LANGUAGE,
  hasUrlLocale = false,
}: {
  children: React.ReactNode;
  initialLanguage?: LanguageCode;
  hasUrlLocale?: boolean;
}) {
  const safeInitial = resolveLanguageCode(initialLanguage);

  const getSnapshot = useCallback((): LanguageCode => {
    if (typeof window === "undefined") return safeInitial;
    const urlLocale = extractLocaleFromPathname(window.location.pathname);
    if (urlLocale) {
      return urlLocale;
    }
    const stored = readStoredLanguage();
    return stored ?? safeInitial;
  }, [safeInitial]);

  const getServerSnapshot = useCallback((): LanguageCode => {
    return safeInitial;
  }, [safeInitial]);

  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const messages = useMemo(() => getMessages(language), [language]);
  const currentLanguageOption = useMemo(() => getLanguageOption(language), [language]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      if (typeof window !== "undefined") {
        syncDocumentSeo(window.location.pathname, messages);
      }
    }
  }, [language, messages]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (hasUrlLocale) {
      const urlLocale = extractLocaleFromPathname(window.location.pathname);
      if (urlLocale) {
        try {
          window.localStorage.setItem(LANGUAGE_STORAGE_KEY, urlLocale);
        } catch {
          // Ignore storage unavailability
        }
      }
    }
  }, [hasUrlLocale]);

  const setLanguage = useCallback((langInput: LanguageCode | string) => {
    const next = resolveLanguageCode(langInput);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        // Ignore storage unavailability
      }

      const currentPath = window.location.pathname || "/";
      const nextPath = localizePath(currentPath, next);
      const nextUrl = `${nextPath}${window.location.search || ""}${window.location.hash || ""}`;
      if (`${currentPath}${window.location.search || ""}${window.location.hash || ""}` !== nextUrl) {
        try {
          window.history.replaceState(null, "", nextUrl);
        } catch {
          // Ignore history errors in constrained sandboxes
        }
      }

      if (typeof document !== "undefined") {
        document.documentElement.lang = next;
        syncDocumentSeo(nextPath, getMessages(next));
      }
    }
    emitChange();
  }, []);

  const localizeHref = useCallback(
    (path: string) => localizePath(path, language),
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      currentLanguageOption,
      messages,
      localizeHref,
    }),
    [language, setLanguage, currentLanguageOption, messages, localizeHref]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
