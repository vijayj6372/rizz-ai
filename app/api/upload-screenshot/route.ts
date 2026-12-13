import { NextResponse } from "next/server";
import {
  getLanguageOption,
  resolveLanguageCode,
  type LanguageCode,
} from "@/lib/i18n";
import { getMessages } from "@/locales";
import type {
  RepliesBySpice,
  ScreenshotAnalysisResult,
  SpiceTierKey,
  SuggestedReply,
} from "@/lib/uploadScreenshotTypes";
import { getSpiceTierFromSlider, SPICE_TIERS } from "@/lib/uploadScreenshotTypes";
import { buildPickupLineFallback } from "@/lib/uploadScreenshotFallback";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const MAX_BASE64_LENGTH = 8 * 1024 * 1024; // ~6MB binary image max
const MAX_TEXT_LENGTH = 5000;

const GEMINI_MODEL_CANDIDATES = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3-flash-preview",
];

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    isValidConversation: {
      type: "BOOLEAN",
      description:
        "True if the screenshot or text contains a chat, DM, dating app message, bio, prompt, or story/photo context you can reply to. False only if completely blank, unreadable, or totally unrelated.",
    },
    invalidReason: {
      type: "STRING",
      description:
        "Short friendly explanation if isValidConversation is false; otherwise empty string.",
    },
    platform: {
      type: "STRING",
      description:
        "Detected app or context such as Hinge, Tinder, Bumble, Instagram DM, iMessage, WhatsApp, Snapchat, Dating Profile, or Text Chat.",
    },
    matchName: {
      type: "STRING",
      description:
        "First name or handle of the match if visible; otherwise empty string.",
    },
    detectedMessagesSummary: {
      type: "STRING",
      description:
        "Concise summary quoting the key incoming message(s) or profile prompt that the user needs to reply to (1-2 sentences).",
    },
    conversationVibe: {
      type: "STRING",
      description:
        "Brief read of the conversation energy and dynamic (e.g., Playful banter, Curious & warm, Dry reply needing a spark).",
    },
    wingmanAdvice: {
      type: "STRING",
      description:
        "One specific, actionable tip tailored to this exact screenshot or message on how to win the reply.",
    },
    repliesBySpice: {
      type: "OBJECT",
      properties: {
        mild: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              style: { type: "STRING" },
              emoji: { type: "STRING" },
              text: { type: "STRING" },
            },
            required: ["style", "emoji", "text"],
          },
        },
        smooth: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              style: { type: "STRING" },
              emoji: { type: "STRING" },
              text: { type: "STRING" },
            },
            required: ["style", "emoji", "text"],
          },
        },
        bold: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              style: { type: "STRING" },
              emoji: { type: "STRING" },
              text: { type: "STRING" },
            },
            required: ["style", "emoji", "text"],
          },
        },
      },
      required: ["mild", "smooth", "bold"],
    },
  },
  required: [
    "isValidConversation",
    "invalidReason",
    "platform",
    "matchName",
    "detectedMessagesSummary",
    "conversationVibe",
    "wingmanAdvice",
    "repliesBySpice",
  ],
};

interface AnalyzeRequestBody {
  mode?: "image" | "text";
  imageBase64?: string;
  mimeType?: string;
  text?: string;
  spiceLevel?: number;
  refresh?: boolean;
  previousReplies?: string[];
  language?: string;
}

function buildLanguageDirective(language: LanguageCode): string {
  const opt = getLanguageOption(language);
  if (language === "en-IN-x-hinglish") {
    return "CRITICAL OUTPUT LANGUAGE: Write ALL generated reply texts, style labels, detectedMessagesSummary, conversationVibe, wingmanAdvice, and invalidReason strictly in natural conversational Indian Hinglish using ONLY the Roman/Latin alphabet (ASCII letters, e.g. 'Aaj main aapki kya help kar sakta hoon?' or 'Saturday coffee par milein kya?'). NEVER use Devanagari Hindi script.";
  }
  return `CRITICAL OUTPUT LANGUAGE: Write ALL generated reply texts, style labels, detectedMessagesSummary, conversationVibe, wingmanAdvice, and invalidReason strictly in ${opt.aiLanguagePromptName} (language code: ${language}).`;
}

function buildPrompt(
  mode: "image" | "text",
  activeTier: SpiceTierKey,
  language: LanguageCode,
  text?: string,
  refresh?: boolean,
  previousReplies?: string[]
): string {
  const activeTierLabel = SPICE_TIERS[activeTier].label;
  const languageDirective = buildLanguageDirective(language);
  const exclusionNote =
    refresh && previousReplies && previousReplies.length > 0
      ? `\nIMPORTANT REFRESH INSTRUCTION: Generate completely fresh angles and different wording. Do NOT repeat or closely paraphrase any of these previous suggestions:\n${previousReplies
          .slice(0, 12)
          .map((line) => `- ${line}`)
          .join("\n")}`
      : "";

  const inputInstruction =
    mode === "image"
      ? `Carefully read ALL text visible in the uploaded screenshot.
- Distinguish who sent which message (typically incoming messages from the match are on the left/gray/white, and the user's own sent messages are on the right/blue/colored).
- If it is a dating profile prompt, bio, or Instagram story rather than a chat thread, read the prompt/bio/caption and photo context to craft replies/openers.`
      : `Carefully read the pasted conversation/message text below and understand what the match wrote or the conversation context:
"""
${text}
"""`;

  return `You are Rizz AI Wingman, an elite, emotionally intelligent modern dating & texting coach.

${languageDirective}

${inputInstruction}

Your task:
1. Extract and summarize the key incoming message(s), prompt, or bio context in "detectedMessagesSummary" so the user sees you accurately read their screenshot/text.
2. Identify the platform ("Hinge", "Tinder", "Bumble", "Instagram DM", "iMessage", "WhatsApp", "Dating Profile", or "Text Chat") and matchName (only if clearly shown, else "").
3. Give a sharp 1-sentence read of the "conversationVibe" and 1 specific, practical "wingmanAdvice" tip tailored to THIS exact conversation.
4. Generate exactly 3 distinct, ready-to-send replies for EACH of the 3 spice slider levels below (currently the user's slider is on "${activeTierLabel}"):
   - "mild" (Mild & Sweet — Safe): Warm, friendly, thoughtful, genuinely engaging, low-pressure charm.
   - "smooth" (Smooth & Playful — Balanced): Confident banter, playful teasing, clever callbacks, effortless charisma.
   - "bold" (Bold & Flirty — Unapologetic): High-tension flirting, unapologetic confidence, daring playfulness, or smooth date/number escalation — bold and attractive, never rude, explicit, or creepy.

Rules for replies:
- Sound 100% like a natural, witty human texting naturally in the target language (1-2 concise sentences max, casual natural punctuation; avoid cringe).
- Reference specific words, hooks, or details from the match's message/prompt/photo whenever possible! Never give generic unrelated lines.
- Follow the CRITICAL OUTPUT LANGUAGE above for every user-facing field in the JSON response, even if the input chat is in another language.
- If the uploaded image contains NO chat, profile, bio, or text to reply to (e.g. blank image or unrelated scenery), set "isValidConversation": false and explain briefly in "invalidReason" in the target language.${exclusionNote}`;
}

function normalizeReplies(
  raw: unknown,
  tier: SpiceTierKey
): SuggestedReply[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is { style?: unknown; emoji?: unknown; text?: unknown } =>
        Boolean(item && typeof item === "object")
    )
    .map((item, idx) => ({
      id: `${tier}-${idx + 1}`,
      style:
        typeof item.style === "string" && item.style.trim()
          ? item.style.trim()
          : SPICE_TIERS[tier].label,
      emoji:
        typeof item.emoji === "string" && item.emoji.trim()
          ? item.emoji.trim()
          : tier,
      text: typeof item.text === "string" ? item.text.trim() : "",
    }))
    .filter((item) => item.text.length > 0)
    .slice(0, 3);
}

function sanitizeResult(raw: Record<string, unknown>): ScreenshotAnalysisResult {
  const rawReplies =
    raw.repliesBySpice && typeof raw.repliesBySpice === "object"
      ? (raw.repliesBySpice as Record<string, unknown>)
      : {};

  const repliesBySpice: RepliesBySpice = {
    mild: normalizeReplies(rawReplies.mild, "mild"),
    smooth: normalizeReplies(rawReplies.smooth, "smooth"),
    bold: normalizeReplies(rawReplies.bold, "bold"),
  };

  return {
    isValidConversation: raw.isValidConversation !== false,
    invalidReason:
      typeof raw.invalidReason === "string" ? raw.invalidReason.trim() : "",
    platform:
      typeof raw.platform === "string" && raw.platform.trim()
        ? raw.platform.trim()
        : "Chat",
    matchName:
      typeof raw.matchName === "string" ? raw.matchName.trim() : "",
    detectedMessagesSummary:
      typeof raw.detectedMessagesSummary === "string"
        ? raw.detectedMessagesSummary.trim()
        : "",
    conversationVibe:
      typeof raw.conversationVibe === "string"
        ? raw.conversationVibe.trim()
        : "",
    wingmanAdvice:
      typeof raw.wingmanAdvice === "string" ? raw.wingmanAdvice.trim() : "",
    repliesBySpice,
  };
}

async function callGeminiWithFallback(
  apiKey: string,
  parts: Array<Record<string, unknown>>,
  temperature: number
): Promise<ScreenshotAnalysisResult> {
  let lastErrorMessage = "Failed to analyze conversation with Gemini AI.";

  for (const model of GEMINI_MODEL_CANDIDATES) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig: {
              temperature,
              responseMimeType: "application/json",
              responseSchema: RESPONSE_SCHEMA,
            },
          }),
          signal: AbortSignal.timeout(18000),
        }
      );

      if (!response.ok) {
        const errBody = await response.text().catch(() => "");
        lastErrorMessage = errBody
          ? `Gemini (${model}) returned status ${response.status}: ${errBody.slice(0, 180)}`
          : `Gemini (${model}) returned status ${response.status}`;
        // Retry next fallback model on transient overload / quota / missing model
        if (
          response.status === 404 ||
          response.status === 429 ||
          response.status === 503 ||
          response.status >= 500
        ) {
          continue;
        }
        throw new Error(lastErrorMessage);
      }

      const payload = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
          finishReason?: string;
        }>;
      };

      const rawText = payload.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim();

      if (!rawText) {
        lastErrorMessage = `Gemini (${model}) returned an empty response.`;
        continue;
      }

      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      const sanitized = sanitizeResult(parsed);

      if (
        sanitized.isValidConversation &&
        sanitized.repliesBySpice.mild.length === 0 &&
        sanitized.repliesBySpice.smooth.length === 0 &&
        sanitized.repliesBySpice.bold.length === 0
      ) {
        lastErrorMessage = `Gemini (${model}) returned no usable reply suggestions.`;
        continue;
      }

      return sanitized;
    } catch (err) {
      lastErrorMessage =
        err instanceof Error ? err.message : "Gemini request failed.";
    }
  }

  throw new Error(lastErrorMessage);
}

export async function POST(request: Request) {
  let body: AnalyzeRequestBody;
  try {
    body = (await request.json()) as AnalyzeRequestBody;
  } catch {
    const fallbackMsgs = getMessages("en").wingman.errors;
    return NextResponse.json(
      { error: fallbackMsgs.invalidJson },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const language = resolveLanguageCode(body.language);
  const errorMessages = getMessages(language).wingman.errors;

  const mode = body.mode;
  if (mode !== "image" && mode !== "text") {
    return NextResponse.json(
      { error: errorMessages.invalidMode },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const clampedSpice =
    typeof body.spiceLevel === "number" && Number.isFinite(body.spiceLevel)
      ? Math.max(0, Math.min(1, body.spiceLevel))
      : 0.5;
  const activeTier = getSpiceTierFromSlider(clampedSpice);

  const parts: Array<Record<string, unknown>> = [];

  if (mode === "image") {
    const mimeType = body.mimeType?.trim().toLowerCase() ?? "";
    if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
      return NextResponse.json(
        { error: errorMessages.unsupportedFormat },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const rawBase64 = (body.imageBase64 ?? "")
      .replace(/^data:[^;]+;base64,/, "")
      .trim();
    if (!rawBase64 || rawBase64.length > MAX_BASE64_LENGTH) {
      return NextResponse.json(
        {
          error: !rawBase64
            ? errorMessages.imageMissing
            : errorMessages.imageTooLarge,
        },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    parts.push({
      inlineData: {
        mimeType,
        data: rawBase64,
      },
    });
    parts.push({
      text: buildPrompt(
        "image",
        activeTier,
        language,
        undefined,
        body.refresh,
        body.previousReplies
      ),
    });
  } else {
    const trimmedText = body.text?.trim() ?? "";
    if (!trimmedText) {
      return NextResponse.json(
        { error: errorMessages.emptyText },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }
    if (trimmedText.length > MAX_TEXT_LENGTH) {
      return NextResponse.json(
        { error: errorMessages.textTooLong },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    parts.push({
      text: buildPrompt(
        "text",
        activeTier,
        language,
        trimmedText,
        body.refresh,
        body.previousReplies
      ),
    });
  }

  const apiKey = process.env.GEMINI_UPLOAD_SCREENSHOT_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      buildPickupLineFallback({
        previousReplies: body.previousReplies,
        reason: "API key is not configured.",
        language,
      }),
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const temperature = body.refresh ? 1.05 : 0.85;
    const result = await callGeminiWithFallback(apiKey, parts, temperature);

    return NextResponse.json(result, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : errorMessages.genericError;
    return NextResponse.json(
      buildPickupLineFallback({
        previousReplies: body.previousReplies,
        reason: message,
        language,
      }),
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }
}
