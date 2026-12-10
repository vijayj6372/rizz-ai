import { flirtyLines, poeticLines, boldSexyLines } from "@/data/pickupLines";
import type {
  ScreenshotAnalysisResult,
  SpiceTierKey,
  SuggestedReply,
} from "@/lib/uploadScreenshotTypes";

function pickRandomLine(pool: readonly string[], used: Set<string>): string {
  const candidates = pool.filter((line) => !used.has(line));
  const source = candidates.length > 0 ? candidates : pool;
  const chosen = source[Math.floor(Math.random() * source.length)] ?? "";
  if (chosen) {
    used.add(chosen);
  }
  return chosen;
}

function buildTierTrio(tier: SpiceTierKey, used: Set<string>): SuggestedReply[] {
  const flirty = pickRandomLine(flirtyLines, used);
  const poetic = pickRandomLine(poeticLines, used);
  const bold = pickRandomLine(boldSexyLines, used);

  const cards: SuggestedReply[] = [
    { id: `${tier}-flirty`, style: "Smooth & Charming", emoji: "smooth", text: flirty },
    { id: `${tier}-poetic`, style: "Poetic & Witty", emoji: "poetic", text: poetic },
    { id: `${tier}-bold`, style: "Bold & Spicy", emoji: "bold", text: bold },
  ];

  // Rotate card emphasis slightly per slider tier while keeping 1 line from each collection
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
 * Generates fallback reply sets using one random line each from
 * flirtyLines, poeticLines, and boldSexyLines ONLY when Gemini hits
 * an API error or daily quota limit.
 */
export function buildPickupLineFallback(options?: {
  previousReplies?: string[];
  reason?: string;
}): ScreenshotAnalysisResult {
  const used = new Set(
    (options?.previousReplies ?? []).map((item) => item.trim()).filter(Boolean)
  );
  const quotaHit = isQuotaOrRateLimitMessage(options?.reason);

  return {
    isValidConversation: true,
    invalidReason: "",
    platform: "Backup Lines",
    matchName: "",
    detectedMessagesSummary: "",
    conversationVibe: "Backup pickup lines — 1 Flirty, 1 Poetic & 1 Bold & Spicy",
    wingmanAdvice:
      "AI hit an API limit or temporary error, so each set includes one random line from Flirty, Poetic, and Bold collections. Tap Shuffle for a fresh mix or Retry AI.",
    isFallback: true,
    fallbackReason: quotaHit
      ? "Gemini daily quota limit reached — showing random pickup lines from Flirty, Poetic & Bold collections."
      : "Gemini AI returned an API error — showing random pickup lines from Flirty, Poetic & Bold collections.",
    repliesBySpice: {
      mild: buildTierTrio("mild", used),
      smooth: buildTierTrio("smooth", used),
      bold: buildTierTrio("bold", used),
    },
  };
}
