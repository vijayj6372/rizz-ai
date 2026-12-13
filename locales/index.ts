import type { LanguageCode } from "@/lib/i18n";
import type { LocaleMessages } from "./types";
import { en } from "./en";
import { es } from "./es";
import { de } from "./de";
import { fr } from "./fr";
import { ptBR } from "./pt-BR";
import { it } from "./it";
import { ru } from "./ru";
import { zhCN } from "./zh-CN";
import { ja } from "./ja";
import { enINxHinglish } from "./en-IN-x-hinglish";

export type { LocaleMessages };

export const LOCALES: Record<LanguageCode, LocaleMessages> = {
  en,
  es,
  de,
  fr,
  "pt-BR": ptBR,
  it,
  ru,
  "zh-CN": zhCN,
  ja,
  "en-IN-x-hinglish": enINxHinglish,
};

export function getMessages(language: LanguageCode): LocaleMessages {
  return LOCALES[language] || LOCALES.en;
}
