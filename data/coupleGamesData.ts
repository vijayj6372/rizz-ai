import rawGames from "./lovelyGames.json";
import { resolveLanguageCode, type LanguageCode } from "@/lib/i18n";
import { getLocalizedGameMeta } from "@/locales/datasets/coupleGamesCatalog";
import type { LocaleMessages } from "@/locales/types";

export type GameCategory =
  | "classics"
  | "conversation"
  | "fun"
  | "romance"
  | "lifestyle";

export type GameMechanic =
  | "cards"
  | "two-choice"
  | "truth-or-dare"
  | "true-false"
  | "timer"
  | "partner-pick"
  | "wheel"
  | "dice"
  | "mad-libs";

export type QuestionType = "prompt" | "choice" | "truth" | "dare";

export interface QuestionItem {
  id: string;
  text: string;
  optionA?: string;
  optionB?: string;
  truth?: string;
  dare?: string;
  answer?: boolean;
  explanation?: string;
  emoji?: string;
  die?: string;
  label?: string;
  type?: QuestionType;
}

export interface GameModule {
  slug: string;
  title: string;
  emoji: string;
  category: GameCategory;
  categoryName: string;
  mechanic: GameMechanic;
  description: string;
  heading?: string;
  questionCount: number;
  estimatedTime: string;
  bestFor: string;
  questions: QuestionItem[];
}

interface RawQuestion {
  text?: string;
  prompt?: string;
  optionA?: string;
  optionB?: string;
  truth?: string;
  dare?: string;
  answer?: boolean;
  explanation?: string;
  emoji?: string;
  die?: string;
  label?: string;
}

interface RawGame {
  id: string;
  slug: string;
  title: string;
  category: string;
  emoji: string;
  description: string;
  questionCount: number;
  questions: RawQuestion[];
  type: GameMechanic;
  heading?: string;
}

const CATEGORY_MAP: Record<string, GameCategory> = {
  "Classic Party Games": "classics",
  "Conversation & Connection": "conversation",
  "Fun & Lighthearted": "fun",
  "Romance & Intimacy": "romance",
  "Lifestyle & Growth": "lifestyle",
};

const BEST_FOR_MAP: Record<GameCategory, string> = {
  classics: "Date nights, parties, road trips",
  conversation: "Deep talks, dinner dates, cozy evenings",
  fun: "Laugh breaks, double dates, quick rounds",
  romance: "Anniversaries, pillow talk, date nights",
  lifestyle: "Long-distance, check-ins, future planning",
};

function estimateTime(count: number, mechanic: GameMechanic): string {
  if (mechanic === "wheel" || mechanic === "dice" || mechanic === "mad-libs") {
    return "5–15 min";
  }
  if (count <= 20) return "5–15 min";
  if (count <= 45) return "10–25 min";
  return "15–40 min";
}

function decodeHtmlEntities(value?: string): string {
  if (!value) return "";
  return value
    .replace(/&#x27;|&#39;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"');
}

function normalizeQuestion(
  slug: string,
  item: RawQuestion,
  index: number,
  mechanic: GameMechanic
): QuestionItem {
  const id = `${slug}-${index + 1}`;
  if (mechanic === "truth-or-dare") {
    return {
      id,
      text: decodeHtmlEntities(item.truth || item.dare || item.text || ""),
      truth: item.truth ? decodeHtmlEntities(item.truth) : undefined,
      dare: item.dare ? decodeHtmlEntities(item.dare) : undefined,
      type: "truth",
    };
  }
  if (mechanic === "two-choice") {
    return {
      id,
      text: decodeHtmlEntities(item.prompt || item.text || ""),
      optionA: item.optionA ? decodeHtmlEntities(item.optionA) : undefined,
      optionB: item.optionB ? decodeHtmlEntities(item.optionB) : undefined,
      type: "choice",
    };
  }
  if (mechanic === "dice") {
    return {
      id,
      text: decodeHtmlEntities(item.label ? `${item.emoji || "🎲"} ${item.label}` : item.text || ""),
      emoji: item.emoji,
      die: item.die,
      label: item.label ? decodeHtmlEntities(item.label) : undefined,
      type: "prompt",
    };
  }
  return {
    id,
    text: decodeHtmlEntities(item.text || item.prompt || ""),
    answer: item.answer,
    explanation: item.explanation ? decodeHtmlEntities(item.explanation) : undefined,
    emoji: item.emoji,
    type: "prompt",
  };
}

const parsedGames = rawGames as RawGame[];

export const coupleGames: GameModule[] = parsedGames.map((raw) => {
  const category = CATEGORY_MAP[raw.category] ?? "fun";
  const mechanic = raw.type || "cards";
  const questions = (raw.questions || []).map((item, idx) =>
    normalizeQuestion(raw.slug, item, idx, mechanic)
  );
  const cleanTitle = decodeHtmlEntities(raw.title);
  const cleanHeading = raw.heading ? decodeHtmlEntities(raw.heading) : undefined;
  const cleanDescription = decodeHtmlEntities(raw.heading || raw.description || `${cleanTitle} for couples`);
  return {
    slug: raw.slug,
    title: cleanTitle,
    emoji: raw.emoji,
    category,
    categoryName: raw.category,
    mechanic,
    description: cleanDescription,
    heading: cleanHeading,
    questionCount: questions.length,
    estimatedTime: estimateTime(questions.length, mechanic),
    bestFor: BEST_FOR_MAP[category],
    questions,
  };
});

export const catalogSlugs: string[] = coupleGames.map((g) => g.slug);

const aliases: Record<string, string> = {
  "would-you-rather": "would-you-rather-for-couples",
  "this-or-that": "this-or-that-for-couples",
  "truth-or-dare": "truth-or-dare-for-couples",
  "never-have-i-ever": "never-have-i-ever-for-couples",
  "conversation-starters": "conversation-starters-for-couples",
  "deep-questions": "deep-questions-for-couples",
  "pillow-talk": "pillow-talk-questions-for-couples",
  "36-questions-fall-in-love": "36-questions-to-fall-in-love",
  "funny-questions": "funny-questions-for-couples",
  "red-green-flags": "red-flag-green-flag",
  "romantic-questions": "romantic-questions-for-couples",
  "flirty-questions": "flirty-questions-to-ask-a-girl",
  "love-language-quiz": "love-language-quiz-for-couples",
  "long-distance-connect": "long-distance-relationship-games",
  "bucket-list": "couple-bucket-list-ideas",
  "relationship-check-in": "relationship-check-in-questions",
};

export const gameBySlug = (slug: string): GameModule | undefined => {
  const resolved = aliases[slug] ?? slug;
  return coupleGames.find((g) => g.slug === resolved);
};

export const gameCategoryLabels: Record<GameCategory, string> = {
  classics: "Classic Party Games",
  conversation: "Conversation & Connection",
  fun: "Fun & Lighthearted",
  romance: "Romance & Intimacy",
  lifestyle: "Lifestyle & Growth",
};

export function localizeGameModule(
  game: GameModule,
  language: LanguageCode | string,
  messages: LocaleMessages
): GameModule {
  const norm = resolveLanguageCode(language);
  const meta = getLocalizedGameMeta(game.slug, game.title, game.description, norm);
  return {
    ...game,
    title: meta.title,
    description: meta.description,
    categoryName: messages.coupleGames.categories[game.category] || game.categoryName,
    bestFor: messages.coupleGames.bestFor[game.category] || game.bestFor,
    estimatedTime:
      messages.coupleGames.timeRangeMap[game.estimatedTime] || game.estimatedTime,
  };
}
