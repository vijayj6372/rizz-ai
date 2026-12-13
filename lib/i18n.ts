export type LanguageCode =
  | "en"
  | "es"
  | "de"
  | "fr"
  | "pt-BR"
  | "it"
  | "ru"
  | "zh-CN"
  | "ja"
  | "en-IN-x-hinglish";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  countryCode: string;
  /** Canonical URL segment without leading slash ("" for default English) */
  urlSegment: string;
  /** Canonical URL prefix with leading slash ("" for default English) */
  urlPrefix: string;
  /** Hreflang tag value for SEO alternates */
  hreflang: string;
  /** Open Graph locale tag (e.g., en_US) */
  ogLocale: string;
  /** Human-readable name used in AI generation prompts */
  aiLanguagePromptName: string;
}

export const DEFAULT_LANGUAGE: LanguageCode = "en";
export const LANGUAGE_STORAGE_KEY = "rizz_app_language";
export const LOCALE_HEADER_NAME = "x-rizz-locale";
export const PATHNAME_HEADER_NAME = "x-rizz-pathname";

/**
 * Exact 10 supported languages in the specified dropdown order:
 * English, Español, Deutsch, Français, Português, Italiano, Русский, 中文, 日本語, Hinglish.
 */
export const LANGUAGES: LanguageOption[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇺🇸",
    countryCode: "us",
    urlSegment: "",
    urlPrefix: "",
    hreflang: "en",
    ogLocale: "en_US",
    aiLanguagePromptName: "natural English",
  },
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    countryCode: "es",
    urlSegment: "es",
    urlPrefix: "/es",
    hreflang: "es",
    ogLocale: "es_ES",
    aiLanguagePromptName: "natural Spanish",
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    countryCode: "de",
    urlSegment: "de",
    urlPrefix: "/de",
    hreflang: "de",
    ogLocale: "de_DE",
    aiLanguagePromptName: "natural German",
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    countryCode: "fr",
    urlSegment: "fr",
    urlPrefix: "/fr",
    hreflang: "fr",
    ogLocale: "fr_FR",
    aiLanguagePromptName: "natural French",
  },
  {
    code: "pt-BR",
    name: "Portuguese (Brazil)",
    nativeName: "Português",
    flag: "🇧🇷",
    countryCode: "br",
    urlSegment: "pt-br",
    urlPrefix: "/pt-br",
    hreflang: "pt-BR",
    ogLocale: "pt_BR",
    aiLanguagePromptName: "natural Brazilian Portuguese",
  },
  {
    code: "it",
    name: "Italian",
    nativeName: "Italiano",
    flag: "🇮🇹",
    countryCode: "it",
    urlSegment: "it",
    urlPrefix: "/it",
    hreflang: "it",
    ogLocale: "it_IT",
    aiLanguagePromptName: "natural Italian",
  },
  {
    code: "ru",
    name: "Russian",
    nativeName: "Русский",
    flag: "🇷🇺",
    countryCode: "ru",
    urlSegment: "ru",
    urlPrefix: "/ru",
    hreflang: "ru",
    ogLocale: "ru_RU",
    aiLanguagePromptName: "natural Russian",
  },
  {
    code: "zh-CN",
    name: "Chinese (Simplified)",
    nativeName: "中文",
    flag: "🇨🇳",
    countryCode: "cn",
    urlSegment: "zh-cn",
    urlPrefix: "/zh-cn",
    hreflang: "zh-CN",
    ogLocale: "zh_CN",
    aiLanguagePromptName: "Simplified Chinese",
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    countryCode: "jp",
    urlSegment: "ja",
    urlPrefix: "/ja",
    hreflang: "ja",
    ogLocale: "ja_JP",
    aiLanguagePromptName: "natural Japanese",
  },
  {
    code: "en-IN-x-hinglish",
    name: "Hinglish",
    nativeName: "Hinglish",
    flag: "🇮🇳",
    countryCode: "in",
    urlSegment: "hinglish",
    urlPrefix: "/hinglish",
    hreflang: "en-IN",
    ogLocale: "en_IN",
    aiLanguagePromptName:
      "natural conversational Indian Hinglish using ONLY Roman script (Latin alphabet, never Devanagari Hindi)",
  },
];

const LANGUAGE_MAP = new Map<LanguageCode, LanguageOption>(
  LANGUAGES.map((lang) => [lang.code, lang])
);

const ALIAS_TO_LANGUAGE: Record<string, LanguageCode> = {
  en: "en",
  "en-us": "en",
  "en-gb": "en",
  es: "es",
  "es-es": "es",
  de: "de",
  "de-de": "de",
  fr: "fr",
  "fr-fr": "fr",
  pt: "pt-BR",
  "pt-br": "pt-BR",
  "pt-pt": "pt-BR",
  it: "it",
  "it-it": "it",
  ru: "ru",
  "ru-ru": "ru",
  zh: "zh-CN",
  "zh-cn": "zh-CN",
  "zh-hans": "zh-CN",
  ja: "ja",
  "ja-jp": "ja",
  hi: "en-IN-x-hinglish",
  hinglish: "en-IN-x-hinglish",
  "en-in": "en-IN-x-hinglish",
  "en-in-x-hinglish": "en-IN-x-hinglish",
};

/** Normalize any stored, header, or URL language token into a supported LanguageCode. */
export function normalizeLanguageCode(input?: string | null): LanguageCode | null {
  if (!input || typeof input !== "string") return null;
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (LANGUAGE_MAP.has(trimmed as LanguageCode)) {
    return trimmed as LanguageCode;
  }
  return ALIAS_TO_LANGUAGE[trimmed.toLowerCase()] ?? null;
}

/** Resolve any input to a valid LanguageCode, falling back to DEFAULT_LANGUAGE ("en"). */
export function resolveLanguageCode(input?: string | null): LanguageCode {
  return normalizeLanguageCode(input) ?? DEFAULT_LANGUAGE;
}

export function getLanguageOption(code?: string | null): LanguageOption {
  const normalized = normalizeLanguageCode(code) ?? DEFAULT_LANGUAGE;
  return LANGUAGE_MAP.get(normalized) ?? LANGUAGES[0];
}

export interface ParsedLocalePathname {
  locale: LanguageCode | null;
  matchedSegment: string | null;
  canonicalSegment: string;
  strippedPathname: string;
  needsRedirect: boolean;
}

/**
 * Inspect the first segment of a pathname for a locale prefix (or alias like /pt, /zh, /en, /pt-BR).
 */
export function parseLocalePathname(pathname: string): ParsedLocalePathname {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalizedPath.split("/").filter(Boolean);
  if (segments.length === 0) {
    return {
      locale: null,
      matchedSegment: null,
      canonicalSegment: "",
      strippedPathname: "/",
      needsRedirect: false,
    };
  }

  const first = segments[0];
  const matchedLocale = normalizeLanguageCode(first);
  if (!matchedLocale) {
    return {
      locale: null,
      matchedSegment: null,
      canonicalSegment: "",
      strippedPathname: normalizedPath,
      needsRedirect: false,
    };
  }

  const option = getLanguageOption(matchedLocale);
  const rest = segments.slice(1).join("/");
  const strippedPathname = rest ? `/${rest}` : "/";
  const needsRedirect = first !== option.urlSegment;

  return {
    locale: matchedLocale,
    matchedSegment: first,
    canonicalSegment: option.urlSegment,
    strippedPathname,
    needsRedirect,
  };
}

/** Extract only a canonical active locale from a URL pathname, or null when unprefixed. */
export function extractLocaleFromPathname(pathname: string): LanguageCode | null {
  const parsed = parseLocalePathname(pathname);
  return parsed.locale;
}

/** Remove any locale prefix from a URL pathname while keeping leading slash. */
export function stripLocalePrefix(pathname: string): string {
  return parseLocalePathname(pathname).strippedPathname;
}

/** Build a localized path (keeps / for English and adds /es, /de, ... for non-English). */
export function localizePath(path: string, language: LanguageCode): string {
  if (!path) return getLanguageOption(language).urlPrefix || "/";
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }

  const match = path.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const rawPathname = match?.[1] || "/";
  const search = match?.[2] || "";
  const hash = match?.[3] || "";

  const cleanPathname = stripLocalePrefix(rawPathname);
  const option = getLanguageOption(language);

  if (!option.urlPrefix) {
    return `${cleanPathname}${search}${hash}`;
  }

  const combined =
    cleanPathname === "/" ? option.urlPrefix : `${option.urlPrefix}${cleanPathname}`;
  return `${combined}${search}${hash}`;
}

/** Simple `{key}` template interpolation helper for dynamic localized strings. */
export function formatMessage(
  template: string,
  values?: Record<string, string | number>
): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (full, key: string) =>
    key in values ? String(values[key]) : full
  );
}
