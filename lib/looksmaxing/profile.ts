export type Gender = "male" | "female";

export interface Scores {
  overall: number;
  potential: number;
  jawline: number;
  cheekBones: number;
  skinQuality: number;
  masculinity: number;
}

export interface FaceData {
  canthalTilt: string;
  eyeShape: string;
  eyeType: string;
  faceShape: string;
  maxillaDevelopment: string;
  jawWidth: string;
  noseShape: string;
}

export interface GlowTip {
  id: string;
  title: string;
  detail: string;
}

export interface GeometryReadout {
  faceWidthHeight: string;
  symmetryOffset: string;
  canthalTiltDeg: string;
  jawToCheek: string;
}

export interface LookProfile {
  scores: Scores;
  faceData: FaceData;
  geometry: GeometryReadout;
  glowTips: GlowTip[];
  percentile: number;
}

const CANTHAL = ["Positive", "Neutral", "Slightly Positive", "Negative"];
const EYE_SHAPE = ["Almond Eyes", "Hunter", "Round", "Hooded", "Upturned"];
const EYE_TYPE = ["Hunter", "Deep-set", "Neutral"];
const FACE_SHAPE = ["Heart", "Diamond", "Oval", "Square", "Oblong", "Triangle"];
const MAXILLA = ["Neutral", "Forward-grown", "Balanced"];
const JAW = ["Wide & Angular", "Medium", "Narrow", "Strong"];
const NOSE = ["Roman or Aquiline", "Roman", "Aquiline", "Snub", "Greek"];

export const GLOW_TIPS: GlowTip[] = [
  { id: "beard", title: "Facial Hair Care", detail: "Shape beard lines so the jaw reads cleaner in photos." },
  { id: "lips", title: "Lip Health", detail: "Exfoliate and moisturise daily so lips look even and cared for." },
  { id: "brows", title: "Eyebrow Grooming", detail: "Tidy brows frame the eyes and add structure without over-plucking." },
  { id: "cheeks", title: "Cheek Definition", detail: "Lower body fat and consistent training can make cheekbones easier to see." },
  { id: "skin", title: "Skincare Routine", detail: "Cleanser, moisturiser, and daily SPF cover most everyday skin needs." },
  { id: "fitness", title: "Training Consistency", detail: "Strength work and sleep change how the face and posture present over time." },
  { id: "teeth", title: "Teeth Care", detail: "Brushing, flossing, and a dentist visit do more than whitening strips alone." },
  { id: "spf", title: "Daily SPF", detail: "Sunscreen is the simplest habit for slowing sun-related skin aging." },
  { id: "hair", title: "Fresh Haircut", detail: "A cut that suits your face shape keeps hair from hiding your features." },
  { id: "texture", title: "Night Moisturiser", detail: "A plain moisturiser at night helps texture more reliably than a new product every week." },
];

export const LOADING_STAGES = [
  "Reading the photo in your browser",
  "Building the look profile",
  "Assigning feature notes",
  "Choosing grooming ideas",
  "Finishing your results",
];

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function gen100(): number {
  const r = Math.random();
  if (r < 0.02) return 90 + Math.floor(Math.random() * 10);
  if (r < 0.12) return 80 + Math.floor(Math.random() * 10);
  if (r < 0.35) return 70 + Math.floor(Math.random() * 10);
  if (r < 0.65) return 60 + Math.floor(Math.random() * 10);
  if (r < 0.88) return 50 + Math.floor(Math.random() * 10);
  return 40 + Math.floor(Math.random() * 10);
}

export function tierFor(
  score: number,
  tiers?: { strong: string; solid: string; typical: string; refine: string }
): { label: string; tone: "high" | "mid" | "low" } {
  if (score >= 80) return { label: tiers?.strong || "Strong", tone: "high" };
  if (score >= 70) return { label: tiers?.solid || "Solid", tone: "mid" };
  if (score >= 60) return { label: tiers?.typical || "Typical", tone: "mid" };
  return { label: tiers?.refine || "Room to refine", tone: "low" };
}

export function buildLookProfile(): LookProfile {
  const jawline = gen100();
  const cheekBones = gen100();
  const skinQuality = gen100();
  const genderScore = gen100();
  const subAverage = Math.round((jawline + cheekBones + skinQuality + genderScore) / 4);
  const overall = Math.min(99, Math.max(35, subAverage));
  const potential = Math.min(99, Math.max(overall + 5, Math.round(overall * 1.12)));

  const glowTips = [...GLOW_TIPS].sort(() => Math.random() - 0.5).slice(0, 4);
  const percentile = Math.min(
    98,
    Math.max(
      51,
      overall >= 85
        ? 88 + Math.floor(Math.random() * 10)
        : overall >= 75
          ? 76 + Math.floor(Math.random() * 13)
          : overall >= 65
            ? 62 + Math.floor(Math.random() * 16)
            : 48 + Math.floor(Math.random() * 16),
    ),
  );

  const canthalTiltVal = (3.8 + ((overall - 40) / 60) * 3.4 + (Math.random() - 0.5) * 0.8).toFixed(1);
  const symmetryOffsetVal = Math.max(0.004, 0.022 - (overall / 100) * 0.016 + (Math.random() - 0.5) * 0.002).toFixed(3);
  const faceWidthHeightVal = (0.78 + ((cheekBones - 50) / 100) * 0.08).toFixed(3);
  const jawToCheekVal = (0.73 + ((jawline - 50) / 100) * 0.09).toFixed(3);

  return {
    scores: { overall, potential, jawline, cheekBones, skinQuality, masculinity: genderScore },
    faceData: {
      canthalTilt: pick(CANTHAL),
      eyeShape: pick(EYE_SHAPE),
      eyeType: pick(EYE_TYPE),
      faceShape: pick(FACE_SHAPE),
      maxillaDevelopment: pick(MAXILLA),
      jawWidth: pick(JAW),
      noseShape: pick(NOSE),
    },
    geometry: {
      faceWidthHeight: faceWidthHeightVal,
      symmetryOffset: symmetryOffsetVal,
      canthalTiltDeg: `${canthalTiltVal}°`,
      jawToCheek: jawToCheekVal,
    },
    glowTips,
    percentile,
  };
}
