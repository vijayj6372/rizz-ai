import { flirtyLines, poeticLines, boldSexyLines } from "@/data/pickupLines";
import { resolveLanguageCode, type LanguageCode } from "@/lib/i18n";
import type {
  ScreenshotAnalysisResult,
  SpiceTierKey,
  SuggestedReply,
} from "@/lib/uploadScreenshotTypes";
import { getMessages } from "@/locales";
import { LOCALIZED_PICKUP_POOLS } from "@/locales/datasets/pickupLines";

function pickRandomLine(pool: readonly string[], used: Set<string>): string {
  const candidates = pool.filter((line) => !used.has(line));
  const source = candidates.length > 0 ? candidates : pool;
  const chosen = source[Math.floor(Math.random() * source.length)] ?? "";
  if (chosen) {
    used.add(chosen);
  }
  return chosen;
}

function buildTierTrio(
  tier: SpiceTierKey,
  used: Set<string>,
  language: LanguageCode
): SuggestedReply[] {
  const messages = getMessages(language);
  const styles = messages.wingman.fallbackStyles;

  const localizedPool =
    language === "en" ? null : LOCALIZED_PICKUP_POOLS[language];

  const smoothLine = pickRandomLine(
    localizedPool ? localizedPool.smooth : flirtyLines,
    used
  );
  const mildLine = pickRandomLine(
    localizedPool ? localizedPool.mild : poeticLines,
    used
  );
  const boldLine = pickRandomLine(
    localizedPool ? localizedPool.bold : boldSexyLines,
    used
  );

  const cards: SuggestedReply[] = [
    { id: `${tier}-smooth`, style: styles.smooth, emoji: "", text: smoothLine },
    { id: `${tier}-poetic`, style: styles.poetic, emoji: "", text: mildLine },
    { id: `${tier}-bold`, style: styles.bold, emoji: "", text: boldLine },
  ];

  if (tier === "mild") {
    return [cards[1], cards[0], cards[2]];
  }
  if (tier === "bold") {
    return [cards[2], cards[0], cards[1]];
  }
  return cards;
}

export function isQuotaOrRateLimitMessage(message?: string): boolean {
  if (!message) return false;
  return /429|quota|rate[- ]?limit|resource_exhausted|exceeded/i.test(message);
}

/**
 * Generates localized fallback reply sets using curated pools in the active language
 * when Gemini hits an API error or daily quota limit.
 */
export function buildPickupLineFallback(options?: {
  previousReplies?: string[];
  reason?: string;
  language?: LanguageCode | string;
}): ScreenshotAnalysisResult {
  const language = resolveLanguageCode(options?.language);
  const messages = getMessages(language);
  const used = new Set(
    (options?.previousReplies ?? []).map((item) => item.trim()).filter(Boolean)
  );
  const quotaHit = isQuotaOrRateLimitMessage(options?.reason);

  return {
    isValidConversation: true,
    invalidReason: "",
    platform: messages.wingman.fallbackPlatform,
    matchName: "",
    detectedMessagesSummary: "",
    conversationVibe: messages.wingman.fallbackVibe,
    wingmanAdvice: messages.wingman.fallbackAdvice,
    isFallback: true,
    fallbackReason: quotaHit
      ? messages.wingman.fallbackReasonQuota
      : messages.wingman.fallbackReasonError,
    repliesBySpice: {
      mild: buildTierTrio("mild", used, language),
      smooth: buildTierTrio("smooth", used, language),
      bold: buildTierTrio("bold", used, language),
    },
  };
}
