export type SpiceTierKey = "mild" | "smooth" | "bold";

export interface SuggestedReply {
  id: string;
  style: string;
  emoji: string;
  text: string;
}

export interface RepliesBySpice {
  mild: SuggestedReply[];
  smooth: SuggestedReply[];
  bold: SuggestedReply[];
}

export interface ScreenshotAnalysisResult {
  isValidConversation: boolean;
  invalidReason: string;
  platform: string;
  matchName: string;
  detectedMessagesSummary: string;
  conversationVibe: string;
  wingmanAdvice: string;
  repliesBySpice: RepliesBySpice;
  isFallback?: boolean;
  fallbackReason?: string;
}

export interface SpiceTierMeta {
  key: SpiceTierKey;
  label: string;
  shortLabel: string;
  snapValue: number;
  badgeClass: string;
  description: string;
}

export const SPICE_TIERS: Record<SpiceTierKey, SpiceTierMeta> = {
  mild: {
    key: "mild",
    label: "Mild & Sweet",
    shortLabel: "Safe",
    snapValue: 0.15,
    badgeClass: "bg-[#FFF6E8] text-[#CC6416] border-[#FFD599]",
    description: "Warm, thoughtful, and naturally charming",
  },
  smooth: {
    key: "smooth",
    label: "Smooth & Playful",
    shortLabel: "Balanced",
    snapValue: 0.5,
    badgeClass: "bg-[#FFF0E8] text-[#E85D1C] border-[#FFBD99]",
    description: "Witty banter, clever teasing, and effortless confidence",
  },
  bold: {
    key: "bold",
    label: "Bold & Flirty",
    shortLabel: "Unapologetic",
    snapValue: 0.85,
    badgeClass: "bg-[#FFF0F2] text-[#E82E4D] border-[#FFB3BE]",
    description: "Direct flirting, high chemistry, and confident energy",
  },
};

export function getSpiceTierFromSlider(sliderValue: number): SpiceTierKey {
  if (sliderValue < 0.33) return "mild";
  if (sliderValue < 0.67) return "smooth";
  return "bold";
}
