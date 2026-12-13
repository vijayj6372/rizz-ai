import { resolveLanguageCode, type LanguageCode } from "@/lib/i18n";
import { LOVE_LIFE_LOCALE_PACKS } from "@/locales/datasets/loveLife";

export type FeatureMode =
  | "rate-bf"
  | "rate-gf"
  | "rate-crush"
  | "rate-couple"
  | "roast-ex"
  | "rate-ex";

export interface FeatureModeConfig {
  id: FeatureMode;
  title: string;
  subtitle: string;
  icon: string;
  gradient: string;
  badge: string;
  person1Label: string;
  person2Label: string;
  showPerson2: boolean;
}

export const FEATURE_MODES: FeatureModeConfig[] = [
  {
    id: "rate-bf",
    title: "Rate My Boyfriend",
    subtitle: "Analyze his devotion, green flags & long-term potential ❤️",
    icon: "👦",
    gradient: "from-pink-500 to-rose-600",
    badge: "Boyfriend Rating",
    person1Label: "Your Name",
    person2Label: "Boyfriend's Name",
    showPerson2: true,
  },
  {
    id: "rate-gf",
    title: "Rate My Girlfriend",
    subtitle: "Evaluate her affection, heart sync & relationship magic 💖",
    icon: "👧",
    gradient: "from-purple-500 to-pink-500",
    badge: "Girlfriend Rating",
    person1Label: "Your Name",
    person2Label: "Girlfriend's Name",
    showPerson2: true,
  },
  {
    id: "rate-crush",
    title: "Rate Me vs Crush",
    subtitle: "Discover your crush probability & mutual spark intensity 😍",
    icon: "😍",
    gradient: "from-amber-400 to-rose-500",
    badge: "Crush Match",
    person1Label: "Your Name",
    person2Label: "Crush's Name",
    showPerson2: true,
  },
  {
    id: "rate-couple",
    title: "Rate Me vs GF/BF",
    subtitle: "Complete couple synergy, marriage score & soul connection 💕",
    icon: "💞",
    gradient: "from-rose-500 to-indigo-600",
    badge: "Couple Synergy",
    person1Label: "Partner 1",
    person2Label: "Partner 2",
    showPerson2: true,
  },
  {
    id: "roast-ex",
    title: "Roast My Ex",
    subtitle: "Unfiltered AI savage roast, clown meter & drama score 😂",
    icon: "🔥",
    gradient: "from-orange-500 to-red-600",
    badge: "Savage AI Roast",
    person1Label: "Your Name",
    person2Label: "Ex's Name",
    showPerson2: true,
  },
  {
    id: "rate-ex",
    title: "Rate My Ex",
    subtitle: "Move-on index, regret probability & 'Should You Text?' verdict 💔",
    icon: "💔",
    gradient: "from-slate-700 to-purple-900",
    badge: "Ex Audit",
    person1Label: "Your Name",
    person2Label: "Ex's Name",
    showPerson2: true,
  },
];

export interface MarriageMetrics {
  compatibility: number;
  successScore: number;
  familyCompatibility: number;
  lifeGoalsAlignment: number;
  communicationMatch: number;
  trustLevel: number;
  longTermStability: number;
  advice: string;
}

export interface FallsFirstMetrics {
  fallsFirstProbability: number;
  emotionalAttachment: number;
  interestLevel: number;
  thinkingAboutYou: number;
  crushIntensity: number;
  initiatesContactScore: number;
  obsessionMeter: number;
  attachmentSpeed: number;
  verdict: string;
}

export interface LovesMoreMetrics {
  loveIntensity: number;
  effortScore: number;
  affectionScore: number;
  careLevel: number;
  emotionalInvestment: number;
  giftGiving: number;
  timeInvestment: number;
  actsOfService: number;
  verdict: string;
}

export interface SoulmateMetrics {
  soulConnection: number;
  personalityHarmony: number;
  heartSyncScore: number;
  destinyMatch: number;
  energyCompatibility: number;
  soulmateProbability: number;
  spiritualMatch: number;
  universeAlignment: number;
}

export interface RoastExMetrics {
  savageLevel: number;
  toxicity: number;
  dramaMeter: number;
  walkingRedFlag: number;
  mainCharacterSyndrome: number;
  gaslightingProbability: number;
  clownMeter: number;
  entertainmentRating: number;
  aiRoastText: string;
}

export interface RateExMetrics {
  overallRating: number;
  loyalty: number;
  communication: number;
  effort: number;
  greenFlagsCount: number;
  redFlagsCount: number;
  regretProbability: number;
  shouldYouTextThem: string;
  moveOnScore: number;
}

export interface BonusMetrics {
  luckyCoupleScore: number;
  chemistryLevel: number;
  happinessPotential: number;
  attractionStrength: number;
  conversationVibe: number;
  futureTogetherScore: number;
  greenFlagRatio: number;
  redFlagRatio: number;
  relationshipValue: number;
  romanceLevel: number;
  perfectMatchScore: number;
}

export interface RadarPoint {
  subject: string;
  A: number;
  fullMark: number;
}

export interface LoveMetrics {
  romance: number;
  communication: number;
  passion: number;
  harmony: number;
}

export interface LoveLifeResult {
  id: string;
  featureMode: FeatureMode;
  name1: string;
  name2: string;
  photo1?: string;
  photo2?: string;
  score: number;
  compatibilityDesc: string;
  marriageText: string;
  marriageMonthYear: string;
  childrenCount: number;
  childrenText: string;
  metrics: LoveMetrics;
  marriage: MarriageMetrics;
  whoFallsFirst: FallsFirstMetrics;
  whoLovesMore: LovesMoreMetrics;
  soulmates: SoulmateMetrics;
  roastEx?: RoastExMetrics;
  rateEx?: RateExMetrics;
  bonusMetrics: BonusMetrics;
  radarData: RadarPoint[];
  aiSummary: {
    overview: string;
    strengths: string[];
    weaknesses: string[];
    greenFlags: string[];
    redFlags: string[];
    advice: string;
    futurePrediction: string;
  };
  createdAt: string;
}

const COMPATIBILITY_DESCRIPTIONS: { threshold: number; text: string }[] = [
  {
    threshold: 95,
    text: "An extraordinary chemistry! Your connection is written in the stars! ⛰️💖",
  },
  {
    threshold: 90,
    text: "Unstoppable connection! You two are absolute soulmates! ✨💫",
  },
  {
    threshold: 85,
    text: "Pure magic! A passionate and deeply comforting bond! 🔥🌹",
  },
  {
    threshold: 80,
    text: "High-voltage sparks! Endless laughter and total harmony! ⚡🥂",
  },
  {
    threshold: 75,
    text: "Sweet & harmonious! Built on trust, warmth, and cozy cuddles! 🥞☕",
  },
  {
    threshold: 70,
    text: "A beautiful slow burn! Growing warmer and stronger every day! 🌱🌸",
  },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const MARRIAGE_TEMPLATES = [
  "Let the preparations begin! Your wedding is planned for {monthYear}! 💒🥂",
  "A fairytale sunset ceremony is waiting for you in {monthYear}! 💍✨",
  "Get ready for the party of the century! You'll exchange vows in {monthYear}! 🎉👰",
  "Destiny has chosen its date! Your dream wedding takes place in {monthYear}! 🕊️💖",
];

const ROAST_QUOTES = [
  "This person's text response rate moves slower than a software update on 2G Wi-Fi 🐢.",
  "They think being 'emotionally unavailable' is a luxury lifestyle brand 🤡.",
  "100% chance they still check their ex's Spotify public playlists for subliminal messages 😂.",
  "Their red flags are so bright you could use them as emergency flares on a dark highway 🚩⚡.",
  "Main character syndrome level: 99.9%. They treat relationships like an audition for a reality TV show 📺.",
];

export function getLocalizedFeatureModes(language: LanguageCode | string = "en"): FeatureModeConfig[] {
  const norm = resolveLanguageCode(language);
  const pack = LOVE_LIFE_LOCALE_PACKS[norm] || LOVE_LIFE_LOCALE_PACKS.en;
  return FEATURE_MODES.map((base) => {
    const ov = pack.modes[base.id];
    if (!ov) return base;
    return {
      ...base,
      title: ov.title,
      subtitle: ov.subtitle,
      badge: ov.badge,
      person1Label: ov.person1Label,
      person2Label: ov.person2Label,
    };
  });
}

export function calculateLoveLife(
  name1: string,
  name2: string = "",
  mode: FeatureMode = "rate-couple",
  photo1?: string,
  photo2?: string,
  quizAnswers?: Record<string, string>,
  language: LanguageCode | string = "en"
): LoveLifeResult {
  const normLang = resolveLanguageCode(language);
  const pack = LOVE_LIFE_LOCALE_PACKS[normLang] || LOVE_LIFE_LOCALE_PACKS.en;

  const n1 = name1.trim().toLowerCase() || "person a";
  const n2 = name2.trim().toLowerCase() || "person b";
  const combined = [n1, n2, mode].sort().join("+");

  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  const absHash = Math.abs(hash);

  const quizBonus = quizAnswers ? Object.keys(quizAnswers).length * 2 : 0;
  const baseMin = mode === "roast-ex" ? 42 : mode === "rate-ex" ? 55 : 76;
  const scoreRange = mode === "roast-ex" ? 50 : mode === "rate-ex" ? 40 : 23;
  const rawScore = baseMin + (absHash % scoreRange) + (quizBonus % 5);
  const score = Math.min(99, Math.max(35, rawScore));

  const matchDesc =
    pack.compatDescriptions.find((d) => score >= d.threshold) ||
    pack.compatDescriptions[pack.compatDescriptions.length - 1];

  const startYear = 2028 + (absHash % 6);
  const monthIndex = absHash % 12;
  const monthYear = `${pack.months[monthIndex]} ${startYear}`;
  const marriageTemplate = pack.marriageTemplates[absHash % pack.marriageTemplates.length];
  const marriageText = marriageTemplate.replace("{monthYear}", monthYear);

  const childrenCount = 1 + ((absHash >> 3) % 4);
  const childEntries: string[] = [];
  for (let i = 0; i < childrenCount; i++) {
    childEntries.push(pack.childEntry(startYear + 1 + i * 2));
  }
  const childrenText =
    childrenCount === 1
      ? pack.childSingle(startYear + 1)
      : pack.childMulti(childrenCount, childEntries);

  const marriageComp = Math.min(99, Math.max(50, score + ((absHash % 7) - 3)));
  const marriage: MarriageMetrics = {
    compatibility: marriageComp,
    successScore: Math.min(99, Math.max(52, marriageComp + ((absHash % 5) - 2))),
    familyCompatibility: 75 + ((absHash * 3) % 24),
    lifeGoalsAlignment: 78 + ((absHash * 5) % 21),
    communicationMatch: 70 + ((absHash * 7) % 28),
    trustLevel: 80 + ((absHash * 11) % 19),
    longTermStability: 76 + ((absHash * 13) % 23),
    advice: pack.marriageAdvice,
  };

  const p1 = name1.trim() || pack.partnerFallbacks[0];
  const p2 = name2.trim() || pack.partnerFallbacks[1];

  const fallsFirstProb = 65 + (absHash % 34);
  const winnerName = fallsFirstProb > 80 ? p1 : p2;
  const whoFallsFirst: FallsFirstMetrics = {
    fallsFirstProbability: fallsFirstProb,
    emotionalAttachment: 72 + ((absHash * 4) % 27),
    interestLevel: 82 + ((absHash * 6) % 17),
    thinkingAboutYou: 88 + ((absHash * 8) % 11),
    crushIntensity: 85 + ((absHash * 2) % 14),
    initiatesContactScore: 79 + ((absHash * 9) % 20),
    obsessionMeter: 70 + ((absHash * 14) % 29),
    attachmentSpeed: 77 + ((absHash * 10) % 22),
    verdict: pack.fallsFirstVerdict(winnerName),
  };

  const loverName = absHash % 2 === 0 ? p1 : p2;
  const whoLovesMore: LovesMoreMetrics = {
    loveIntensity: 84 + ((absHash * 3) % 15),
    effortScore: 78 + ((absHash * 5) % 21),
    affectionScore: 82 + ((absHash * 7) % 17),
    careLevel: 89 + ((absHash * 9) % 10),
    emotionalInvestment: 85 + ((absHash * 11) % 14),
    giftGiving: 73 + ((absHash * 13) % 25),
    timeInvestment: 80 + ((absHash * 15) % 19),
    actsOfService: 86 + ((absHash * 17) % 13),
    verdict: pack.lovesMoreVerdict(loverName),
  };

  const soulmates: SoulmateMetrics = {
    soulConnection: Math.min(99, Math.max(60, score + ((absHash % 9) - 4))),
    personalityHarmony: 75 + ((absHash * 4) % 24),
    heartSyncScore: 82 + ((absHash * 8) % 17),
    destinyMatch: 86 + ((absHash * 12) % 13),
    energyCompatibility: 88 + ((absHash * 16) % 11),
    soulmateProbability: Math.min(99, Math.max(65, score + 2)),
    spiritualMatch: 79 + ((absHash * 20) % 20),
    universeAlignment: 91 + ((absHash * 24) % 8),
  };

  const roastQuoteIndex = absHash % pack.roastQuotes.length;
  const roastEx: RoastExMetrics = {
    savageLevel: 85 + (absHash % 14),
    toxicity: 60 + ((absHash * 3) % 35),
    dramaMeter: 70 + ((absHash * 5) % 28),
    walkingRedFlag: 65 + ((absHash * 7) % 32),
    mainCharacterSyndrome: 80 + ((absHash * 9) % 19),
    gaslightingProbability: 55 + ((absHash * 11) % 40),
    clownMeter: 88 + ((absHash * 13) % 11),
    entertainmentRating: 95,
    aiRoastText: pack.roastQuotes[roastQuoteIndex],
  };

  const rateEx: RateExMetrics = {
    overallRating: Math.max(30, score - 25),
    loyalty: 55 + ((absHash * 2) % 40),
    communication: 48 + ((absHash * 4) % 45),
    effort: 52 + ((absHash * 6) % 42),
    greenFlagsCount: 1 + (absHash % 3),
    redFlagsCount: 3 + (absHash % 5),
    regretProbability: 78 + (absHash % 20),
    shouldYouTextThem: pack.shouldTextVerdicts[absHash % 4],
    moveOnScore: 88 + (absHash % 11),
  };

  const bonusMetrics: BonusMetrics = {
    luckyCoupleScore: 80 + ((absHash * 2) % 19),
    chemistryLevel: 85 + ((absHash * 4) % 14),
    happinessPotential: 88 + ((absHash * 6) % 11),
    attractionStrength: 90 + ((absHash * 8) % 9),
    conversationVibe: 83 + ((absHash * 10) % 16),
    futureTogetherScore: 86 + ((absHash * 12) % 13),
    greenFlagRatio: 82,
    redFlagRatio: 18,
    relationshipValue: 92,
    romanceLevel: 87 + ((absHash * 14) % 12),
    perfectMatchScore: score,
  };

  const radarData: RadarPoint[] = [
    { subject: pack.radarSubjects[0], A: bonusMetrics.romanceLevel, fullMark: 100 },
    { subject: pack.radarSubjects[1], A: marriage.communicationMatch, fullMark: 100 },
    { subject: pack.radarSubjects[2], A: bonusMetrics.chemistryLevel, fullMark: 100 },
    { subject: pack.radarSubjects[3], A: soulmates.personalityHarmony, fullMark: 100 },
    { subject: pack.radarSubjects[4], A: marriage.trustLevel, fullMark: 100 },
    { subject: pack.radarSubjects[5], A: bonusMetrics.futureTogetherScore, fullMark: 100 },
  ];

  const aiSummary = {
    overview: pack.aiOverview(p1, p2, score),
    strengths: pack.aiStrengths,
    weaknesses: pack.aiWeaknesses,
    greenFlags: pack.aiGreenFlags,
    redFlags: pack.aiRedFlags,
    advice: pack.aiAdvice,
    futurePrediction: pack.aiFuturePrediction(startYear),
  };

  return {
    id: `love-${Date.now()}-${absHash}`,
    featureMode: mode,
    name1: name1.trim(),
    name2: name2.trim(),
    photo1,
    photo2,
    score,
    compatibilityDesc: matchDesc.text,
    marriageText,
    marriageMonthYear: monthYear,
    childrenCount,
    childrenText,
    metrics: {
      romance: bonusMetrics.romanceLevel,
      communication: marriage.communicationMatch,
      passion: bonusMetrics.chemistryLevel,
      harmony: soulmates.personalityHarmony,
    },
    marriage,
    whoFallsFirst,
    whoLovesMore,
    soulmates,
    roastEx: mode === "roast-ex" || mode === "rate-ex" ? roastEx : undefined,
    rateEx: mode === "rate-ex" ? rateEx : undefined,
    bonusMetrics,
    radarData,
    aiSummary,
    createdAt: new Date().toISOString(),
  };
}
