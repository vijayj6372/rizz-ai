import { resolveLanguageCode, type LanguageCode } from "@/lib/i18n";
import { getEuGameMeta, type GameCatalogLocale, type LocalizedGameMeta } from "./coupleGamesCatalogEu";
import { getIntlGameMeta, type GameCatalogIntlLocale } from "./coupleGamesCatalogIntl";

const EU_LOCALES = new Set<string>(["es", "de", "fr", "pt-BR", "it"]);
const INTL_LOCALES = new Set<string>(["ru", "zh-CN", "ja", "en-IN-x-hinglish"]);

export function getLocalizedGameMeta(
  slug: string,
  fallbackTitle: string,
  fallbackDescription: string,
  language: LanguageCode | string
): LocalizedGameMeta {
  const norm = resolveLanguageCode(language);
  if (norm === "en") {
    return { title: fallbackTitle, description: fallbackDescription };
  }
  if (EU_LOCALES.has(norm)) {
    return getEuGameMeta(norm as GameCatalogLocale, slug) ?? { title: fallbackTitle, description: fallbackDescription };
  }
  if (INTL_LOCALES.has(norm)) {
    return getIntlGameMeta(norm as GameCatalogIntlLocale, slug) ?? { title: fallbackTitle, description: fallbackDescription };
  }
  return { title: fallbackTitle, description: fallbackDescription };
}
