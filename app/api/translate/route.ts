import { NextResponse } from "next/server";
import { getLanguageOption, resolveLanguageCode } from "@/lib/i18n";

const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta";
const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3-flash-preview",
] as const;

const CACHE_MAX_SIZE = 4000;
const TRANSLATION_CACHE = new Map<string, string>();

const TRANSLATION_SCHEMA = {
  type: "OBJECT",
  required: ["translations"],
  properties: {
    translations: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
};

function setCache(key: string, value: string) {
  if (TRANSLATION_CACHE.size >= CACHE_MAX_SIZE) {
    const oldestKey = TRANSLATION_CACHE.keys().next().value;
    if (oldestKey) TRANSLATION_CACHE.delete(oldestKey);
  }
  TRANSLATION_CACHE.set(key, value);
}

interface TranslateRequestBody {
  targetLanguage?: string;
  items?: unknown;
}

export async function POST(request: Request) {
  let body: TranslateRequestBody;
  try {
    body = (await request.json()) as TranslateRequestBody;
  } catch {
    return NextResponse.json({ translations: [] }, { status: 400 });
  }

  const language = resolveLanguageCode(body.targetLanguage);
  const items = Array.isArray(body.items)
    ? body.items
        .map((item) => (typeof item === "string" ? item : ""))
        .slice(0, 80)
    : [];

  if (items.length === 0 || language === "en") {
    return NextResponse.json({ translations: items });
  }

  const missingIndices: number[] = [];
  const missingTexts: string[] = [];
  const results = [...items];

  items.forEach((text, index) => {
    const trimmed = text.trim();
    if (!trimmed) {
      results[index] = text;
      return;
    }
    const cacheKey = `${language}::${trimmed}`;
    const cached = TRANSLATION_CACHE.get(cacheKey);
    if (cached) {
      results[index] = cached;
    } else {
      missingIndices.push(index);
      missingTexts.push(trimmed);
    }
  });

  if (missingTexts.length === 0) {
    return NextResponse.json({ translations: results });
  }

  const apiKey = process.env.GEMINI_UPLOAD_SCREENSHOT_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({ translations: results, partial: true });
  }

  const opt = getLanguageOption(language);
  const langRule =
    language === "en-IN-x-hinglish"
      ? "Translate each string into natural conversational Indian Hinglish using ONLY the Roman/Latin alphabet (ASCII letters, e.g. 'Aaj main aapki kya help kar sakta hoon?'). NEVER output Devanagari script."
      : `Translate each string naturally and accurately into ${opt.aiLanguagePromptName} (${language}).`;

  const prompt = `${langRule}
Preserve proper nouns, tone, humor, and concise phrasing.
Return a JSON object matching {"translations": [...]} with EXACTLY ${missingTexts.length} strings in the exact same order.

Input JSON array:
${JSON.stringify(missingTexts)}`;

  for (const model of GEMINI_MODELS) {
    try {
      const response = await fetch(
        `${GEMINI_API_BASE}/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 4096,
              responseMimeType: "application/json",
              responseSchema: TRANSLATION_SCHEMA,
            },
          }),
          signal: AbortSignal.timeout(18000),
        }
      );

      if (!response.ok) continue;

      const payload = (await response.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawText = payload.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim();

      if (!rawText) continue;

      const parsed = JSON.parse(rawText) as { translations?: unknown };
      if (!Array.isArray(parsed.translations)) continue;
      const translationList = parsed.translations as unknown[];

      missingIndices.forEach((origIdx, arrPos) => {
        const translated = translationList[arrPos];
        if (typeof translated === "string" && translated.trim()) {
          const clean = translated.trim();
          results[origIdx] = clean;
          setCache(`${language}::${missingTexts[arrPos]}`, clean);
        }
      });

      return NextResponse.json({ translations: results });
    } catch {
      // Try next Gemini model
    }
  }

  return NextResponse.json({ translations: results, partial: true });
}
