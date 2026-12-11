"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Download,
  Droplets,
  Dumbbell,
  Flame,
  ImageIcon,
  Link2,
  Loader2,
  MessageCircle,
  MessageCircleMore,
  Scan,
  Scissors,
  Send,
  Settings,
  Sun,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { BellCurveView } from "@/components/looksmaxing/BellCurveView";
import {
  LOOKSMAX_ONBOARDING_KEY,
  type LooksmaxOnboardingState,
} from "@/components/looksmaxing/LooksmaxOnboarding";
import { CopiedToast } from "@/components/CopiedToast";
import { LOOKSMAX_VIOLET_PILL_STYLE } from "@/lib/looksmaxing/content";
import {
  buildLookProfile,
  LOADING_STAGES,
  type Gender,
  type LookProfile,
} from "@/lib/looksmaxing/profile";

type DockTab = "scan" | "daily" | "coach";
type ScanStep = null | "front" | "side";

interface SavedProgressSnapshot {
  savedAt: string;
  scores: LookProfile["scores"];
  thumbUri?: string;
}

const DAILY_STORAGE_KEY = "rizz_looksmax_daily_v2";
const SAVED_ANALYSES_KEY = "rizz_saved_analyses";

const DEFAULT_HABIT_MAP: Record<string, boolean> = {
  eyebrows: true,
  "face-styling": true,
  skincare: true,
  hair: true,
};

const COACH_LEARN_TOPICS: Array<{
  id: string;
  title: string;
  tileClass: string;
  Icon: LucideIcon;
  summary: string;
  steps: string[];
}> = [
  {
    id: "overall",
    title: "Improve your overall",
    tileClass: "bg-[linear-gradient(135deg,#8F18FF_0%,#D438FF_100%)]",
    Icon: Flame,
    summary: "Highest-leverage fundamentals across sleep, grooming, posture, and daily skincare.",
    steps: [
      "Lock a consistent 7.5–8 hour sleep schedule to reduce eye puffiness.",
      "Keep hair, eyebrows, and beard neckline neatly shaped every 2–3 weeks.",
      "Maintain an upright thoracic spine and neutral chin-to-neck posture.",
      "Stick to gentle cleanser + daily SPF 50 every morning without skipping.",
    ],
  },
  {
    id: "muscle",
    title: "Gain more muscle",
    tileClass: "bg-[linear-gradient(135deg,#0D9488_0%,#10B981_100%)]",
    Icon: Dumbbell,
    summary: "Structured compound resistance training builds frame width, posture, and collar contrast.",
    steps: [
      "Train 3–4 days weekly focusing on progressive overload across compound lifts.",
      "Prioritize upper back, lateral delts, and neck posture muscles for frame symmetry.",
      "Hit roughly 1.6g–2.0g protein per kg bodyweight across balanced whole meals.",
      "Log sets and weights each week so progression stays objective.",
    ],
  },
  {
    id: "fat",
    title: "Lose body fat",
    tileClass: "bg-[linear-gradient(135deg,#F97316_0%,#EC4899_100%)]",
    Icon: Activity,
    summary: "Moderate, sustainable caloric deficit reveals underlying cheekbone and lower-third contour.",
    steps: [
      "Aim for a mild 300–450 kcal daily deficit instead of crash dieting.",
      "Walk 8,000–10,000 daily steps to raise expenditure without recovery fatigue.",
      "Watch hidden sodium and late-night refined carbs if morning facial bloat lingers.",
      "Drink steady water and eat high-potassium whole foods (greens, avocado, berries).",
    ],
  },
  {
    id: "skin",
    title: "Get clear skin",
    tileClass: "bg-[linear-gradient(135deg,#84CC16_0%,#22C55E_100%)]",
    Icon: Droplets,
    summary: "Protect your moisture barrier first — three simple consistent products outperform 8-step clutter.",
    steps: [
      "Morning: rinse or gentle cleanser, light moisturiser, broad-spectrum SPF 50.",
      "Evening: clean off sunscreen thoroughly and apply a ceramide barrier cream.",
      "Change pillowcases twice a week and avoid resting hands on cheeks.",
      "Introduce only one new targeted active (like gentle salicylic or retinoid) at a time.",
    ],
  },
  {
    id: "jawline",
    title: "Sharpen your jawline",
    tileClass: "bg-[linear-gradient(135deg,#3B82F6_0%,#6366F1_100%)]",
    Icon: UserRound,
    summary: "Lower facial fluid retention, tongue-to-palate rest posture, and cleaner contrast lighting make the lower third read crisper.",
    steps: [
      "Reduce submental fold tension by keeping ears stacked over shoulders.",
      "If wearing stubble/beard, shave ~1 cm above the Adam's apple to lift jaw definition.",
      "Use natural 45-degree overhead-side window lighting instead of flat flash in photos.",
      "Stay consistent with overall body-fat management rather than gimmicky jaw chews.",
    ],
  },
];

const COACH_PROMPTS = [
  "How do I reduce facial puffiness fast?",
  "Best haircut for my face shape?",
  "Simple daily skincare order?",
  "How do I take better profile photos?",
] as const;

function buildCoachReply(question: string, gender: Gender, profile: LookProfile | null): string {
  const q = question.toLowerCase();
  const faceNote = profile ? `${profile.faceData.faceShape} face shape` : "your facial balance";
  const genderLabel = gender === "female" ? "female" : "male";

  if (q.includes("bloat") || q.includes("puff")) {
    return "Focus on three steady habits over 48 hours: cut salty processed meals, drink 2.5–3L water evenly through the day, elevate your head slightly on a clean pillow, and take morning photos 90+ minutes after waking.";
  }
  if (q.includes("hair") || q.includes("cut")) {
    return `Tailored for ${faceNote} (${genderLabel} context): balance width against forehead height. Avoid flat sides if round; add soft texture on top if oval/square; keep the perimeter trimmed every 3–4 weeks.`;
  }
  if (q.includes("skin") || q.includes("acne") || q.includes("routine")) {
    return "Keep it minimal for 6 weeks: AM gentle cleanser + plain moisturiser + SPF 50; PM cleanse + barrier moisturiser (plus one calm active on alternate nights if tolerated).";
  }
  if (q.includes("photo") || q.includes("selfie") || q.includes("angle")) {
    return "Hold the lens at eye level 2–3 steps back (avoid close wide-angle distortion), face an indirect daylight window, relax your shoulders, and shoot 4–5 calm neutral frames.";
  }
  return `Starting from your ${genderLabel} preferences${profile ? ` (${faceNote})` : ""}: consistency in sleep (7.5h+), a 3-step AM/PM skin routine, clean eyebrow/hairline grooming, and posture will move overall presentation fastest without costly products.`;
}

const SLIDE_CARDS = [
  {
    id: "face-scan",
    headingLine1: "Get your ratings and",
    headingLine2: "recommendations",
    cta: "Begin scan",
    mesh: true,
  },
  {
    id: "ten-preview",
    headingLine1: "See what you look like",
    headingLine2: "as a 10/10 profile",
    cta: "Find out",
    mesh: false,
  },
  {
    id: "proportions",
    headingLine1: "Clear ratios, traits &",
    headingLine2: "daily grooming notes",
    cta: "Begin scan",
    mesh: true,
  },
] as const;

const MAX_BYTES = 12 * 1024 * 1024;

function resizeThumbnail(dataUrl: string): Promise<string | undefined> {
  return new Promise((resolve) => {
    const img = document.createElement("img");
    img.onload = () => {
      try {
        const size = 120;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(undefined);
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      } catch {
        resolve(undefined);
      }
    };
    img.onerror = () => resolve(undefined);
    img.src = dataUrl;
  });
}

export function LooksmaxStudio() {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const selfieInputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [dockTab, setDockTab] = useState<DockTab>("scan");
  const [activeSlide, setActiveSlide] = useState<0 | 1 | 2>(0);
  const [scanStep, setScanStep] = useState<ScanStep>(null);

  const [gender, setGender] = useState<Gender>("male");
  const [frontUri, setFrontUri] = useState<string | null>(null);
  const [sideUri, setSideUri] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [showWebcam, setShowWebcam] = useState(false);

  const [phase, setPhase] = useState<"idle" | "loading" | "result">("idle");
  const [loadStage, setLoadStage] = useState(0);
  const [profile, setProfile] = useState<LookProfile | null>(null);
  const [ratingSlide, setRatingSlide] = useState<0 | 1 | 2 | 3>(0);

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [shareOpen, setShareOpen] = useState(false);

  const [dailyDone, setDailyDone] = useState<Record<string, boolean>>(DEFAULT_HABIT_MAP);
  const [savedHistory, setSavedHistory] = useState<SavedProgressSnapshot[]>([]);
  const [progressPicsOpen, setProgressPicsOpen] = useState(false);
  const [coachSelection, setCoachSelection] = useState<string | null>(null);
  const [coachInput, setCoachInput] = useState("");
  const [coachMessages, setCoachMessages] = useState<Array<{ id: string; role: "user" | "coach"; text: string }>>([]);

  const stopWebcam = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setShowWebcam(false);
  };

  useEffect(() => {
    try {
      const savedOnboarding = localStorage.getItem(LOOKSMAX_ONBOARDING_KEY);
      if (savedOnboarding) {
        const parsed = JSON.parse(savedOnboarding) as Partial<LooksmaxOnboardingState>;
        if (parsed.gender === "male" || parsed.gender === "female") {
          setGender(parsed.gender);
        }
      }

      const savedDaily = localStorage.getItem(DAILY_STORAGE_KEY);
      if (savedDaily) {
        const parsedDaily = JSON.parse(savedDaily) as { date?: string; done?: Record<string, boolean> };
        const today = new Date().toISOString().slice(0, 10);
        if (parsedDaily.date === today && parsedDaily.done) {
          setDailyDone(parsedDaily.done);
        }
      }

      const savedRaw = localStorage.getItem(SAVED_ANALYSES_KEY);
      if (savedRaw) {
        const list = JSON.parse(savedRaw) as SavedProgressSnapshot[];
        if (Array.isArray(list)) {
          setSavedHistory(list.filter((item) => item && typeof item.scores?.overall === "number"));
        }
      }
    } catch {
      /* Ignore storage parse issues */
    }

    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const toggleDailyHabit = (id: string) => {
    setDailyDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(
          DAILY_STORAGE_KEY,
          JSON.stringify({ date: new Date().toISOString().slice(0, 10), done: next })
        );
      } catch {
        /* Ignore storage restrictions */
      }
      return next;
    });
  };

  const showToast = (message: string) => {
    setToastMsg(message);
    setToastVisible(true);
  };

  const assignPhotoForCurrentStep = (dataUrl: string) => {
    if (scanStep === "side") {
      setSideUri(dataUrl);
    } else {
      setFrontUri(dataUrl);
      if (scanStep === null) setScanStep("front");
    }
    setUploadError(null);
  };

  const acceptFile = (file: File) => {
    setUploadError(null);
    if (!file.type.startsWith("image/")) {
      setUploadError("Select a JPG, PNG, or WEBP image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setUploadError("File exceeds 12 MB. Select a smaller image.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result !== "string") {
        setUploadError("Unable to read that image.");
        return;
      }
      assignPhotoForCurrentStep(result);
    };
    reader.onerror = () => setUploadError("Unable to read that image.");
    reader.readAsDataURL(file);
  };

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) acceptFile(file);
  };

  const openWebcam = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      selfieInputRef.current?.click();
      return;
    }
    try {
      setShowWebcam(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 640 } },
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      setShowWebcam(false);
      selfieInputRef.current?.click();
    }
  };

  const captureSelfie = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    assignPhotoForCurrentStep(canvas.toDataURL("image/jpeg"));
    stopWebcam();
  };

  const saveSnapshotLocally = async (nextProfile: LookProfile, sourcePhotoUri: string | null) => {
    const thumbUri = sourcePhotoUri ? await resizeThumbnail(sourcePhotoUri) : undefined;
    const record: SavedProgressSnapshot = {
      savedAt: new Date().toISOString(),
      scores: nextProfile.scores,
      thumbUri,
    };
    try {
      const existing = localStorage.getItem(SAVED_ANALYSES_KEY);
      let list: SavedProgressSnapshot[] = existing ? JSON.parse(existing) : [];
      if (!Array.isArray(list)) list = [];
      list.unshift(record);
      if (list.length > 16) list.splice(16);
      localStorage.setItem(SAVED_ANALYSES_KEY, JSON.stringify(list));
      setSavedHistory(list);
    } catch {
      /* Ignore storage overflow */
    }
  };

  const runAnalysis = async () => {
    if (!frontUri) {
      setUploadError("Add a front selfie first.");
      return;
    }
    stopWebcam();
    setUploadError(null);
    setPhase("loading");
    for (let i = 0; i < LOADING_STAGES.length; i++) {
      setLoadStage(i);
      await new Promise((resolve) => setTimeout(resolve, 550));
    }
    const generated = buildLookProfile();
    setProfile(generated);
    setRatingSlide(0);
    setPhase("result");
    setScanStep(null);
    void saveSnapshotLocally(generated, frontUri);
  };

  const startNewScan = () => {
    stopWebcam();
    setFrontUri(null);
    setSideUri(null);
    setUploadError(null);
    setPhase("idle");
    setDockTab("scan");
    setScanStep("front");
  };

  const downloadCard = async () => {
    if (!cardRef.current || !profile) return;
    try {
      showToast("Preparing PNG scorecard...");
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `rizz-ai-lookscore-${profile.scores.overall}.png`;
      link.href = dataUrl;
      link.click();
      showToast("Saved PNG scorecard.");
    } catch {
      showToast("Couldn't save the image. Try again.");
    }
  };

  const shareText = profile
    ? `My free RizzAI Look Score is ${profile.scores.overall}/100! Check yours free at https://www.rizzai.space/looksmaxing`
    : "";

  const shareScore = async () => {
    if (!profile) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Rizz AI Look Score",
          text: shareText,
          url: "https://www.rizzai.space/looksmaxing",
        });
        return;
      } catch {
        /* Dismissed native share sheet */
      }
    }
    setShareOpen(true);
  };

  const activeCard = SLIDE_CARDS[activeSlide];
  const isTenTabActive = activeSlide === 1;
  const activeStepPhoto = scanStep === "side" ? sideUri : frontUri;
  const completedCount = Object.values(dailyDone).filter(Boolean).length;
  const streakDays = completedCount > 0 ? 1 : 0;

  const routineHabits: Array<{ id: string; title: string; Icon: LucideIcon }> = [
    { id: "eyebrows", title: "Groom your eyebrows", Icon: Scissors },
    {
      id: "face-styling",
      title: `${profile ? profile.faceData.faceShape : "Heart"} face styling`,
      Icon: UserRound,
    },
    { id: "skincare", title: "Start a skincare routine", Icon: Droplets },
    { id: "hair", title: "Improve your hair", Icon: Sun },
  ];

  const routineOverall = profile?.scores.overall ?? 86;
  const routinePotential = profile?.scores.potential ?? 95;
  const routineHeadroom = Math.max(1, routinePotential - routineOverall);
  const modelPreviewSrc =
    gender === "male" ? "/images/looksmax-male-model.png" : "/images/looksmax-female-model.png";
  const avatarSrc = frontUri ?? savedHistory[0]?.thumbUri ?? modelPreviewSrc;

  const activeCoachSelection = coachSelection ?? "ask";
  const activeGuide = COACH_LEARN_TOPICS.find((t) => t.id === activeCoachSelection) ?? null;

  const submitCoachQuestion = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = buildCoachReply(clean, gender, profile);
    setCoachMessages((prev) => [
      ...prev,
      { id: `${prev.length}-u`, role: "user", text: clean },
      { id: `${prev.length + 1}-c`, role: "coach", text: reply },
    ]);
    setCoachInput("");
  };

  const selectDockTab = (tab: DockTab) => {
    setDockTab(tab);
    if (tab === "coach") setCoachSelection(null);
  };

  const handleRatingsTouchEnd = (endX: number) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) < 40) return;
    if (diff > 0 && ratingSlide < 3) {
      setRatingSlide((prev) => Math.min(3, prev + 1) as 0 | 1 | 2 | 3);
    } else if (diff < 0 && ratingSlide > 0) {
      setRatingSlide((prev) => Math.max(0, prev - 1) as 0 | 1 | 2 | 3);
    }
  };

  return (
    <div
      className="flex min-h-dvh w-full flex-col justify-between overflow-x-clip bg-[#0B090E] text-zinc-100 pb-[env(safe-area-inset-bottom)]"
      style={{ "--color-foreground": "#FAFAFA" } as React.CSSProperties}
    >
      <input
        id={inputId}
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/*"
        className="sr-only"
        onChange={onFileChange}
        aria-label="Upload photo"
      />
      <input
        ref={selfieInputRef}
        type="file"
        accept="image/*"
        capture="user"
        className="sr-only"
        onChange={onFileChange}
        aria-label="Take a selfie"
      />

      {/* Desktop Top App Bar (replaces bottom mobile dock on md+ so short laptop viewports never clip) */}
      {scanStep === null && (
        <header className="hidden w-full border-b border-white/10 bg-[#0B090E] md:block">
          <div className="mx-auto flex w-full max-w-[1040px] items-center justify-between gap-4 px-6 py-3.5">
            <Link
              href="/looksmaxing"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-zinc-800 bg-[#121116] px-3.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowLeft size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span>Looksmaxing</span>
            </Link>

            <nav
              aria-label="Desktop app navigation"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#121116] p-1"
            >
              {(
                [
                  { id: "scan" as const, label: "Face scan", Icon: Scan },
                  { id: "daily" as const, label: "Glow up routine", Icon: CircleCheck },
                  { id: "coach" as const, label: "Coach", Icon: MessageCircleMore },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = dockTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => selectDockTab(id)}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      active
                        ? "bg-[#7A12FF] text-white"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    <Icon size={14} strokeWidth={1.85} className="shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex min-w-[116px] items-center justify-end gap-2.5">
              {dockTab === "scan" && phase === "result" && (
                <button
                  type="button"
                  onClick={startNewScan}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-800 bg-[#121116] px-3.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <Camera size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span>New scan</span>
                </button>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Mobile Top Utility Row */}
      {scanStep === null && (
        <div className="mx-auto flex w-full max-w-[440px] items-center justify-between gap-2 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] md:hidden">
          <Link
            href="/looksmaxing"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-xs font-medium text-zinc-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>Looksmaxing</span>
          </Link>

          <div className="flex items-center gap-2">
            {dockTab === "scan" && phase === "result" && (
              <button
                type="button"
                onClick={startNewScan}
                className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-800 bg-[#121116] px-3 text-[11px] font-semibold text-zinc-200 transition-colors hover:border-zinc-700"
              >
                <Camera size={12} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                <span>New scan</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-2 sm:px-6 sm:py-3">
        {dockTab === "scan" && scanStep !== null ? (
          /* ─── TWO-STEP SELFIE FLOW: Upload a front selfie -> Upload a side selfie ─── */
          <section
            aria-label={scanStep === "front" ? "Upload a front selfie" : "Upload a side selfie"}
            className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-between py-2 sm:max-w-[460px]"
          >
            {/* Header Bar matching Image 5 */}
            <div className="grid grid-cols-[40px_1fr_40px] items-center pt-[env(safe-area-inset-top)]">
              <button
                type="button"
                disabled={phase === "loading"}
                onClick={() => {
                  stopWebcam();
                  setUploadError(null);
                  if (scanStep === "side") {
                    setScanStep("front");
                  } else {
                    setScanStep(null);
                  }
                }}
                aria-label="Back"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-zinc-200 transition-colors hover:bg-zinc-900 hover:text-white disabled:opacity-40"
              >
                <ChevronLeft size={24} strokeWidth={1.85} className="shrink-0" aria-hidden="true" />
              </button>

              <h1
                className="text-center text-base font-bold tracking-tight text-white sm:text-xl"
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
              >
                {scanStep === "front" ? "Upload a front selfie" : "Upload a side selfie"}
              </h1>

              <div aria-hidden="true" />
            </div>

            <div className="my-auto w-full py-4 sm:py-5">
              {showWebcam ? (
                <div className="space-y-4">
                  <div className="relative h-[min(430px,calc(100dvh-265px))] min-h-[240px] w-full overflow-hidden rounded-[24px] border border-zinc-800 bg-[#050507]">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="h-full w-full scale-x-[-1] object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-white/45"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={captureSelfie}
                      className={`inline-flex min-h-[52px] sm:min-h-14 flex-1 items-center justify-center px-5 text-sm sm:text-base ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                    >
                      Capture
                    </button>
                    <button
                      type="button"
                      onClick={stopWebcam}
                      className="inline-flex min-h-[52px] sm:min-h-14 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-white/70 px-6 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : activeStepPhoto ? (
                <div className="space-y-4 sm:space-y-5">
                  <div className="relative h-[min(430px,calc(100dvh-265px))] min-h-[240px] w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#111015]">
                    <Image
                      src={activeStepPhoto}
                      alt={scanStep === "front" ? "Front selfie preview" : "Side selfie preview"}
                      fill
                      unoptimized
                      className="object-cover"
                    />

                    {phase === "loading" && (
                      <div
                        className="absolute inset-0 flex flex-col justify-end bg-black/75 p-5 text-white"
                        aria-live="polite"
                      >
                        <div className="flex items-center justify-between text-xs font-medium text-zinc-200">
                          <span>{LOADING_STAGES[loadStage]}</span>
                          <span
                            className="tabular-nums"
                            style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                          >
                            {Math.round(((loadStage + 1) / LOADING_STAGES.length) * 100)}%
                          </span>
                        </div>
                        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-zinc-800">
                          <div
                            className="lm-progress h-full rounded-full bg-[linear-gradient(96deg,#5618FE_0%,#8510FF_52%,#B620FF_100%)]"
                            style={{ width: `${((loadStage + 1) / LOADING_STAGES.length) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Exact Twin Action Pills from Image 5: Use Another (Outline) + Continue (Violet) */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <button
                      type="button"
                      disabled={phase === "loading"}
                      onClick={() => {
                        setUploadError(null);
                        if (scanStep === "side") {
                          setSideUri(null);
                        } else {
                          setFrontUri(null);
                        }
                      }}
                      className="inline-flex min-h-[52px] sm:min-h-14 w-full cursor-pointer items-center justify-center rounded-full border-[1.5px] border-white/75 bg-transparent px-6 text-base font-semibold text-white transition-colors hover:bg-white/10 disabled:opacity-50"
                    >
                      Use Another
                    </button>

                    <button
                      type="button"
                      disabled={phase === "loading"}
                      onClick={() => {
                        if (scanStep === "front") {
                          setScanStep("side");
                        } else {
                          void runAnalysis();
                        }
                      }}
                      className={`inline-flex min-h-[52px] sm:min-h-14 w-full items-center justify-center gap-2 px-6 text-base ${LOOKSMAX_VIOLET_PILL_STYLE} disabled:opacity-60`}
                    >
                      {phase === "loading" ? (
                        <>
                          <Loader2 size={17} className="animate-spin shrink-0" aria-hidden="true" />
                          <span>Analyzing...</span>
                        </>
                      ) : (
                        <span>Continue</span>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5 sm:space-y-4">
                  <div
                    className={`relative flex h-[min(390px,calc(100dvh-295px))] min-h-[210px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[24px] border border-dashed px-6 text-center transition-colors ${
                      dragOver
                        ? "border-[#9E32FF] bg-[#161220]"
                        : "border-zinc-700 bg-[#111015] hover:border-zinc-500"
                    }`}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={(event) => {
                      event.preventDefault();
                      setDragOver(false);
                      const file = event.dataTransfer.files?.[0];
                      if (file) acceptFile(file);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={scanStep === "front" ? "Select a front selfie" : "Select a side selfie"}
                  >
                    <ImageIcon size={28} strokeWidth={1.75} className="shrink-0 text-[#B620FF]" aria-hidden="true" />
                    <span className="mt-3 text-base font-semibold text-zinc-100">
                      {scanStep === "front" ? "Select front selfie" : "Select side selfie"}
                    </span>
                    <span className="mt-1 text-xs text-zinc-400">
                      {scanStep === "front"
                        ? "Look straight ahead in clear daylight"
                        : "Turn slightly left or right to show profile"}
                    </span>
                  </div>

                  <div className="space-y-2.5 pt-1 sm:space-y-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className={`inline-flex min-h-[52px] sm:min-h-14 w-full items-center justify-center gap-2 px-6 text-base ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                    >
                      <ImageIcon size={17} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                      <span>Upload Photo</span>
                    </button>

                    <button
                      type="button"
                      onClick={openWebcam}
                      className="inline-flex min-h-[52px] sm:min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-white/75 bg-transparent px-6 text-base font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <Camera size={17} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                      <span>Use Camera</span>
                    </button>

                    {scanStep === "side" && (
                      <button
                        type="button"
                        disabled={phase === "loading"}
                        onClick={() => void runAnalysis()}
                        className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                      >
                        Skip side selfie
                      </button>
                    )}
                  </div>
                </div>
              )}

              {uploadError && (
                <p role="alert" className="mt-4 flex items-center justify-center gap-2 text-xs text-rose-400">
                  <CircleAlert size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span>{uploadError}</span>
                </p>
              )}
            </div>

            <div className="h-2" aria-hidden="true" />
          </section>
        ) : dockTab === "scan" && phase === "result" && profile ? (
          /* ─── MULTI-CARD RATINGS CAROUSEL (Images 1, 3, 4, 6) ─── */
          <RatingsCarousel
            gender={gender}
            frontUri={frontUri}
            profile={profile}
            ratingSlide={ratingSlide}
            onChangeSlide={setRatingSlide}
            cardRef={cardRef}
            onSave={downloadCard}
            onShare={shareScore}
            onTouchStart={(x) => {
              touchStartX.current = x;
            }}
            onTouchEnd={handleRatingsTouchEnd}
          />
        ) : dockTab === "scan" ? (
          /* ─── HOME SCAN SCREEN: Mobile Native Card + Balanced 2-Column Desktop Studio ─── */
          <div className="mx-auto grid w-full max-w-[390px] items-center gap-8 md:max-w-[920px] md:grid-cols-[minmax(320px,380px)_minmax(0,1fr)] md:gap-10 lg:gap-14">
            <div className="mx-auto flex w-full max-w-[380px] flex-col items-center">
              <nav aria-label="Scan modes" className="mb-3 grid w-full grid-cols-2 items-center text-center sm:mb-4">
                <button
                  type="button"
                  onClick={() => setActiveSlide(0)}
                  className={`cursor-pointer py-1.5 text-lg font-semibold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[21px] ${
                    !isTenTabActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                  style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif" }}
                >
                  Face scan
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide(1)}
                  className={`cursor-pointer py-1.5 text-lg font-semibold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[21px] ${
                    isTenTabActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                  style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif" }}
                >
                  You as a 10
                </button>
              </nav>

              <section
                aria-label={activeCard.cta}
                className="relative flex aspect-[3/4.2] max-h-[min(510px,calc(100dvh-215px))] min-h-[340px] w-full flex-col justify-end overflow-hidden rounded-[24px] border border-white/15 bg-[#050507] sm:rounded-[28px]"
              >
                {/* Gender-aware portrait & pixel-locked 3D facial contour mesh */}
                <HeroFacePreview
                  gender={gender}
                  modelSrc={modelPreviewSrc}
                  boostContrast={activeSlide === 1}
                  showMesh={activeCard.mesh}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(5,5,7,0) 58%, rgba(5,5,7,0.78) 72%, #050507 83%)",
                  }}
                />

                <div className="relative z-10 px-4 pb-4 text-center sm:px-5 sm:pb-5">
                  <h1
                    className="text-[18px] font-semibold leading-[1.18] tracking-tight text-white sm:text-[21px]"
                    style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
                  >
                    {activeCard.headingLine1}
                    <br />
                    {activeCard.headingLine2}
                  </h1>

                  <button
                    type="button"
                    onClick={() => setScanStep("front")}
                    className={`mt-3 inline-flex min-h-[46px] w-full items-center justify-center px-6 text-sm sm:mt-3.5 sm:min-h-[50px] sm:text-base ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                  >
                    {activeCard.cta}
                  </button>
                </div>
              </section>

              <div
                className="mt-3 flex items-center justify-center gap-2.5 sm:mt-4"
                role="tablist"
                aria-label="Scan preview slides"
              >
                {SLIDE_CARDS.map((slide, index) => {
                  const slideIndex = index as 0 | 1 | 2;
                  const isCurrent = activeSlide === slideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Slide ${index + 1}`}
                      onClick={() => setActiveSlide(slideIndex)}
                      className={`h-2 w-2 cursor-pointer rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isCurrent ? "bg-white" : "bg-zinc-600 hover:bg-zinc-400"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Right Desktop Studio Overview & Instant Actions (balances wide laptop/desktop screens) */}
            <aside className="hidden flex-col justify-center gap-5 md:flex">
              <div>
                <p
                  className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B620FF]"
                  style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                >
                  IN-BROWSER ENGINE · 100% FREE
                </p>
                <h2
                  className="mt-2 text-3xl font-semibold tracking-tight text-white lg:text-4xl"
                  style={{ fontFamily: "var(--font-lm-serif), Georgia, serif", color: "#FFFFFF" }}
                >
                  {activeSlide === 1
                    ? "Preview your 10/10 headroom"
                    : activeSlide === 2
                      ? "Geometry, traits & routine"
                      : "Ratings and tailored recommendations"}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
                  Add a front and optional side photo in your browser to inspect your overall percentile, six facial scores, structural feature labels, and daily grooming habits.
                </p>
              </div>

              <ol className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#121116]">
                {[
                  {
                    step: "01",
                    title: "Upload a front & side selfie",
                    detail: "Pick JPG, PNG, or WEBP files or capture via webcam.",
                  },
                  {
                    step: "02",
                    title: "Inspect Ratings & analysis",
                    detail: "Bell curve placement, six core scores, and six feature traits.",
                  },
                  {
                    step: "03",
                    title: "Save scorecard & follow routine",
                    detail: "Download a PNG summary or track daily glow-up habits.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5 px-4 py-3.5">
                    <span
                      className="mt-0.5 text-xs font-semibold tabular-nums text-[#B620FF]"
                      style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-5 text-zinc-400">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setScanStep("front")}
                  className={`inline-flex min-h-12 items-center gap-2 px-6 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                >
                  <Camera size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span>{activeCard.cta}</span>
                </button>
                <Link
                  href="/looksmaxing/tips"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-zinc-800 bg-[#121116] px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <span>200+ Free Tips</span>
                </Link>
              </div>
            </aside>
          </div>
        ) : dockTab === "daily" ? (
          /* ─── GLOW UP ROUTINE TAB (Exact UI & Proportions from Reference) ─── */
          <section aria-label="Glow up routine" className="mx-auto w-full max-w-[400px] py-2 sm:max-w-[420px]">
            {/* Header Row */}
            <div className="flex items-center justify-between gap-3">
              <h1
                className="text-[22px] font-bold tracking-tight text-white"
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
              >
                Glow up routine
              </h1>
              <Link
                href="/looksmaxing/onboarding"
                aria-label="Routine settings"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
              >
                <Settings size={20} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              </Link>
            </div>

            {/* Concentric Pill Profile Summary Card */}
            <button
              type="button"
              onClick={() => {
                setDockTab("scan");
                if (!profile) setScanStep("front");
              }}
              className="mt-4 flex w-full cursor-pointer items-center gap-3.5 rounded-full border border-white/15 bg-[#0E0D12] p-2 pr-5 text-left transition-colors hover:border-white/30"
            >
              <Image
                src={avatarSrc}
                alt="Your current profile photo"
                width={68}
                height={68}
                unoptimized
                className="h-16 w-16 shrink-0 rounded-full object-cover ring-1 ring-white/15 sm:h-[68px] sm:w-[68px]"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-6">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-400">Overall</p>
                    <p className="mt-0.5 text-[26px] font-extrabold leading-none tabular-nums text-white">
                      {routineOverall}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-zinc-400">Potential</p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span className="text-[26px] font-extrabold leading-none tabular-nums text-white">
                        {routinePotential}
                      </span>
                      <span className="flex flex-col items-center text-[10px] font-bold leading-[1.05] tabular-nums text-zinc-200">
                        <ArrowUpRight size={10} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
                        <span>+{routineHeadroom}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200">
                  <div
                    className="lm-progress h-full rounded-full bg-[linear-gradient(90deg,#5C14FF_0%,#7A18FF_100%)]"
                    style={{ width: `${routineOverall}%` }}
                  />
                </div>
              </div>

              <ChevronRight size={19} strokeWidth={1.75} className="shrink-0 text-zinc-400" aria-hidden="true" />
            </button>

            {/* Day Streak */}
            <div className="mt-6 mb-3.5 flex items-center gap-1.5 text-[19px] font-bold tracking-tight text-white">
              <span className="tabular-nums">{streakDays}</span>
              <Flame size={19} strokeWidth={2} className="shrink-0 text-orange-400" aria-hidden="true" />
              <span>day streak</span>
            </div>

            {/* 4 Full-Capsule Interactive Violet Routine Pills */}
            <ul className="flex flex-col gap-3.5">
              {routineHabits.map(({ id, title, Icon }) => {
                const checked = Boolean(dailyDone[id]);
                return (
                  <li key={id}>
                    <button
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleDailyHabit(id)}
                      className={`flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 rounded-full px-5 py-3 text-left transition-all ${
                        checked
                          ? "bg-[linear-gradient(90deg,#6311F7_0%,#7318FF_100%)] text-white hover:brightness-110"
                          : "border border-zinc-800 bg-[#14131A] text-zinc-200 hover:border-zinc-700"
                      }`}
                    >
                      <span className="inline-flex items-center gap-3 text-[15px] font-medium">
                        <Icon size={19} strokeWidth={1.85} className="shrink-0" aria-hidden="true" />
                        <span>{title}</span>
                      </span>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                          checked
                            ? "bg-[#09080C] text-[#9D4EFF]"
                            : "border-2 border-zinc-600 text-transparent"
                        }`}
                      >
                        <Check size={14} strokeWidth={2.75} aria-hidden="true" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Progress Picture Section */}
            <div className="mt-6">
              <h2
                className="text-[19px] font-bold tracking-tight text-white"
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
              >
                Progress picture
              </h2>

              <button
                type="button"
                onClick={() => setProgressPicsOpen((prev) => !prev)}
                className="mt-3 flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-white/15 bg-[#0E0D12] px-5 py-3 text-left transition-colors hover:border-white/30"
              >
                <span className="inline-flex items-center gap-3 text-[15px] font-medium text-zinc-100">
                  <Camera size={18} strokeWidth={1.75} className="shrink-0 text-zinc-300" aria-hidden="true" />
                  <span>View your progress pics</span>
                </span>
                <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
                  {savedHistory.length > 0 && (
                    <span className="tabular-nums">{savedHistory.length}</span>
                  )}
                  <ChevronRight
                    size={18}
                    strokeWidth={1.75}
                    className={`shrink-0 transition-transform ${progressPicsOpen ? "rotate-90" : ""}`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {progressPicsOpen && (
                <div className="mt-3 rounded-[24px] border border-zinc-800 bg-[#121116] p-4">
                  {savedHistory.length === 0 ? (
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs text-zinc-400">No scans saved yet on this device.</p>
                      <button
                        type="button"
                        onClick={startNewScan}
                        className="cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-black"
                      >
                        Add photo
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2.5">
                      {savedHistory.slice(0, 6).map((snap) => (
                        <div
                          key={snap.savedAt}
                          className="overflow-hidden rounded-xl border border-zinc-800 bg-[#0B090E] p-1.5 text-center"
                        >
                          {snap.thumbUri ? (
                            <Image
                              src={snap.thumbUri}
                              alt={`Saved scan score ${snap.scores.overall}`}
                              width={96}
                              height={96}
                              unoptimized
                              className="aspect-square w-full rounded-lg object-cover"
                            />
                          ) : (
                            <div className="flex aspect-square items-center justify-center rounded-lg bg-zinc-900 text-zinc-500">
                              <UserRound size={20} strokeWidth={1.75} aria-hidden="true" />
                            </div>
                          )}
                          <p className="mt-1 text-xs font-bold tabular-nums text-white">
                            {snap.scores.overall}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        ) : (
          /* ─── YOUR COACH TAB (Exact Image 6 UI on mobile + Interactive 2-column Coach Studio on md+) ─── */
          <section
            aria-label="Your coach"
            className="mx-auto w-full max-w-[420px] py-2 md:max-w-[900px]"
          >
            <div className="md:grid md:grid-cols-[minmax(300px,380px)_minmax(0,1fr)] md:items-start md:gap-7">
              {/* Left Column / Mobile Coach Menu List (matches Image 6 literally) */}
              <div className={coachSelection !== null ? "hidden md:block" : "block"}>
                <div className="flex items-center justify-between gap-3">
                  <h1
                    className="text-xl font-bold tracking-tight text-white sm:text-2xl"
                    style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
                  >
                    Your coach
                  </h1>
                  <Link
                    href="/looksmaxing/onboarding"
                    aria-label="Coach settings"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
                  >
                    <Settings size={19} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  </Link>
                </div>

                {/* Primary "Ask me anything" Featured Strip Row */}
                <button
                  type="button"
                  onClick={() => setCoachSelection("ask")}
                  className={`mt-4 flex min-h-[60px] w-full cursor-pointer items-stretch overflow-hidden rounded-2xl border bg-[#111015] text-left transition-colors ${
                    activeCoachSelection === "ask" && coachSelection !== null
                      ? "border-white/40"
                      : "border-white/15 hover:border-white/30"
                  }`}
                >
                  <span className="flex w-14 shrink-0 items-center justify-center bg-[linear-gradient(135deg,#6E14FF_0%,#A21EFF_100%)] text-white sm:w-16">
                    <MessageCircleMore size={22} strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <span className="flex flex-1 items-center justify-between gap-3 px-4 py-3">
                    <span className="text-sm font-semibold text-white sm:text-[15px]">Ask me anything</span>
                    <ChevronRight size={18} strokeWidth={1.75} className="shrink-0 text-zinc-400" aria-hidden="true" />
                  </span>
                </button>

                {/* Learn how to... Section */}
                <h2
                  className="mt-6 mb-3 text-base font-bold tracking-tight text-white sm:text-lg"
                  style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
                >
                  Learn how to...
                </h2>

                <ul className="space-y-3">
                  {COACH_LEARN_TOPICS.map(({ id, title, tileClass, Icon }) => {
                    const selected = activeCoachSelection === id && coachSelection !== null;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          onClick={() => setCoachSelection(id)}
                          className={`flex min-h-[60px] w-full cursor-pointer items-stretch overflow-hidden rounded-2xl border bg-[#111015] text-left transition-colors ${
                            selected ? "border-white/45" : "border-white/15 hover:border-white/30"
                          }`}
                        >
                          <span className={`flex w-14 shrink-0 items-center justify-center text-white sm:w-16 ${tileClass}`}>
                            <Icon size={20} strokeWidth={1.85} aria-hidden="true" />
                          </span>
                          <span className="flex flex-1 items-center justify-between gap-3 px-4 py-3">
                            <span className="text-sm font-semibold text-zinc-100 sm:text-[15px]">{title}</span>
                            <ChevronRight
                              size={18}
                              strokeWidth={1.75}
                              className="shrink-0 text-zinc-400"
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right Interactive Detail / Q&A Panel (always visible on md+, drill-in on mobile) */}
              <div className={coachSelection === null ? "hidden md:block" : "block"}>
                {coachSelection !== null && (
                  <button
                    type="button"
                    onClick={() => setCoachSelection(null)}
                    className="mb-4 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-800 bg-[#121116] px-3.5 text-xs font-medium text-zinc-200 hover:text-white md:hidden"
                  >
                    <ChevronLeft size={15} strokeWidth={1.85} className="shrink-0" aria-hidden="true" />
                    <span>Your coach</span>
                  </button>
                )}

                {activeCoachSelection === "ask" || !activeGuide ? (
                  <div className="rounded-[24px] border border-white/15 bg-[#121116] p-4 sm:p-6">
                    <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#6E14FF_0%,#A21EFF_100%)] text-white">
                        <MessageCircleMore size={19} strokeWidth={1.85} aria-hidden="true" />
                      </span>
                      <div>
                        <h2
                          className="text-base font-bold text-white sm:text-lg"
                          style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
                        >
                          Ask me anything
                        </h2>
                        <p className="text-xs text-zinc-400">
                          Instant grooming, skincare, styling &amp; photo guidance in your browser.
                        </p>
                      </div>
                    </div>

                    {/* Quick Tap Question Chips */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {COACH_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => submitCoachQuestion(prompt)}
                          className="cursor-pointer rounded-full border border-zinc-800 bg-[#0B090E] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#8510FF] hover:text-white"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>

                    {/* Conversation Thread */}
                    {coachMessages.length > 0 && (
                      <div className="mt-4 max-h-[260px] space-y-2.5 overflow-y-auto pr-1">
                        {coachMessages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`rounded-2xl px-4 py-3 text-xs leading-5 sm:text-sm ${
                              msg.role === "user"
                                ? "ml-6 bg-[#7A12FF] text-white"
                                : "mr-6 border border-zinc-800 bg-[#0B090E] text-zinc-200"
                            }`}
                          >
                            {msg.text}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Free Question Form */}
                    <form
                      onSubmit={(event) => {
                        event.preventDefault();
                        submitCoachQuestion(coachInput);
                      }}
                      className="mt-4 flex gap-2"
                    >
                      <label htmlFor="coach-question-input" className="sr-only">
                        Ask your coach a question
                      </label>
                      <input
                        id="coach-question-input"
                        type="text"
                        value={coachInput}
                        onChange={(event) => setCoachInput(event.target.value)}
                        placeholder="Ask about jawline, skincare, hair, or photos..."
                        className="min-h-11 min-w-0 flex-1 rounded-full border border-zinc-800 bg-[#0B090E] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#8510FF] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 px-5 text-xs sm:text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                      >
                        <Send size={14} strokeWidth={1.85} className="shrink-0" aria-hidden="true" />
                        <span>Ask</span>
                      </button>
                    </form>
                  </div>
                ) : (
                  <article className="rounded-[24px] border border-white/15 bg-[#121116] p-5 sm:p-6">
                    <div className="flex items-center gap-3.5 border-b border-white/10 pb-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${activeGuide.tileClass}`}
                      >
                        <activeGuide.Icon size={20} strokeWidth={1.85} aria-hidden="true" />
                      </span>
                      <div>
                        <h2
                          className="text-lg font-bold text-white"
                          style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
                        >
                          {activeGuide.title}
                        </h2>
                        <p className="text-xs text-zinc-400">{activeGuide.summary}</p>
                      </div>
                    </div>

                    <ol className="mt-4 space-y-2.5">
                      {activeGuide.steps.map((stepText, idx) => (
                        <li
                          key={stepText}
                          className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-[#0B090E] px-4 py-3"
                        >
                          <span
                            className="mt-0.5 text-xs font-bold tabular-nums text-[#B620FF]"
                            style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                          >
                            0{idx + 1}
                          </span>
                          <p className="text-xs leading-5 text-zinc-200 sm:text-sm">{stepText}</p>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={startNewScan}
                        className={`inline-flex min-h-12 flex-1 items-center justify-center px-5 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                      >
                        Begin face scan
                      </button>
                      <Link
                        href="/looksmaxing/tips"
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
                      >
                        <span>200+ Free Tips</span>
                        <ArrowRight size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Mobile Bottom 3-Item App Navigation Dock (md+ uses the top header bar so bottom never clips on laptop height) */}
      {scanStep === null && (
        <footer className="mx-auto w-full max-w-[420px] border-t border-white/10 px-4 pt-2 pb-[max(0.85rem,env(safe-area-inset-bottom))] md:hidden">
          <nav aria-label="App navigation" className="grid grid-cols-3 items-center text-center">
            {(
              [
                { id: "scan" as const, label: "scan", Icon: Scan },
                { id: "daily" as const, label: "daily", Icon: CircleCheck },
                { id: "coach" as const, label: "coach", Icon: MessageCircleMore },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = dockTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDockTab(id)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    active ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Icon size={21} strokeWidth={1.85} className="shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-medium tracking-tight">{label}</span>
                </button>
              );
            })}
          </nav>
        </footer>
      )}

      <CopiedToast visible={toastVisible} onHide={() => setToastVisible(false)} message={toastMsg} />

      {shareOpen && profile && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-title"
          onClick={() => setShareOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#111114] p-6 text-zinc-100"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-zinc-800 pb-3">
              <h3 id="share-title" className="text-lg font-semibold tracking-tight text-zinc-50">
                Share your free score
              </h3>
              <button
                type="button"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                aria-label="Close share dialog"
                onClick={() => setShareOpen(false)}
              >
                <X size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Shares only your score text and page link. Your photo stays on your device.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer"
              >
                <span>Post on X</span>
              </a>
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                href="https://www.facebook.com/sharer/sharer.php?u=https://www.rizzai.space/looksmaxing"
                target="_blank"
                rel="noreferrer"
              >
                <Users size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <button
                type="button"
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                onClick={async () => {
                  await navigator.clipboard.writeText(shareText);
                  showToast("Score copied.");
                  setShareOpen(false);
                }}
              >
                <Link2 size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                <span>Copy text</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .lm-progress { transition: width 500ms ease; }
        @media (prefers-reduced-motion: reduce) {
          .lm-progress, .animate-spin { transition: none !important; animation: none !important; }
        }
      `}</style>
    </div>
  );
}

function RatingsCarousel({
  gender,
  frontUri,
  profile,
  ratingSlide,
  onChangeSlide,
  cardRef,
  onSave,
  onShare,
  onTouchStart,
  onTouchEnd,
}: {
  gender: Gender;
  frontUri: string | null;
  profile: LookProfile;
  ratingSlide: 0 | 1 | 2 | 3;
  onChangeSlide: (slide: 0 | 1 | 2 | 3) => void;
  cardRef: React.RefObject<HTMLDivElement | null>;
  onSave: () => void;
  onShare: () => void;
  onTouchStart: (x: number) => void;
  onTouchEnd: (x: number) => void;
}) {
  const { scores, faceData, geometry, glowTips, percentile } = profile;
  const genderLabel = gender === "female" ? "Femininity" : "Masculinity";

  const metrics = [
    { label: "Overall", score: scores.overall },
    { label: "Potential", score: scores.potential },
    { label: genderLabel, score: scores.masculinity },
    { label: "Skin Quality", score: scores.skinQuality },
    { label: "Jawline", score: scores.jawline },
    { label: "Cheekbones", score: scores.cheekBones },
  ];

  const analysisRows = [
    { label: "Canthal Tilt", value: faceData.canthalTilt },
    { label: "Eye Shape", value: faceData.eyeShape },
    { label: "Eye Type", value: faceData.eyeType },
    { label: "Face Shape", value: faceData.faceShape },
    { label: "Maxilla Development", value: faceData.maxillaDevelopment },
    { label: "Nose Shape", value: faceData.noseShape },
  ];

  const geometryRows = [
    { label: "Face W / H", value: geometry.faceWidthHeight },
    { label: "Symmetry", value: geometry.symmetryOffset },
    { label: "Canthal tilt", value: geometry.canthalTiltDeg },
    { label: "Jaw / cheek", value: geometry.jawToCheek },
  ];

  const isAnalysisHeading = ratingSlide >= 2;

  return (
    <section
      aria-label={isAnalysisHeading ? "your analysis" : "Ratings"}
      className="mx-auto flex w-full max-w-[410px] flex-col items-center py-2 md:max-w-[460px] lg:max-w-[920px]"
      onTouchStart={(event) => onTouchStart(event.touches[0].clientX)}
      onTouchEnd={(event) => onTouchEnd(event.changedTouches[0].clientX)}
    >
      <h1
        className="text-center text-2xl font-bold tracking-tight text-white lg:hidden"
        style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
      >
        {isAnalysisHeading ? "your analysis" : "Ratings"}
      </h1>
      <h1
        className="hidden text-center text-3xl font-bold tracking-tight text-white lg:block"
        style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
      >
        Ratings &amp; Analysis
      </h1>

      {/* Exportable Rating Cards (1-up carousel on mobile/tablet, side-by-side 2-column showcase on desktop) */}
      <div
        className="w-full rounded-[28px] bg-[#0B090E] lg:mt-4 lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-6"
        ref={cardRef}
      >
        {/* Card 0: Overlapping Circular Avatar + Overall Score + Bell Curve */}
        <div
          className={`relative mt-14 flex flex-col justify-between rounded-[28px] border border-white/15 bg-[#121116] px-4 pt-14 pb-6 text-center sm:mt-16 sm:px-5 sm:pt-16 ${
            ratingSlide === 0 ? "block" : "hidden lg:flex"
          }`}
        >
          <div className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 overflow-hidden rounded-full border border-white/20 bg-[#0B090E] ring-4 ring-[#0B090E] sm:-top-12 sm:h-24 sm:w-24">
            <Image
              src={
                frontUri ??
                (gender === "male" ? "/images/looksmax-male-model.png" : "/images/looksmax-female-model.png")
              }
              alt="Analyzed face avatar"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-base font-medium text-zinc-200">Overall</p>
            <p className="mt-0.5 text-[52px] font-extrabold leading-none tracking-tight tabular-nums text-white sm:text-[60px]">
              {scores.overall}
            </p>
          </div>

          <div className="mt-4">
            <BellCurveView variant="violet" score={scores.overall} percentile={percentile} />
          </div>
        </div>

        {/* Card 1: Overlapping Circular Avatar + 2x3 Metric Progress Bars */}
        <div
          className={`relative mt-14 flex flex-col justify-between rounded-[28px] border border-white/15 bg-[#121116] px-5 pt-14 pb-5 sm:mt-16 sm:px-6 sm:pt-16 ${
            ratingSlide === 1 ? "block" : "hidden lg:flex"
          }`}
        >
          <div className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 overflow-hidden rounded-full border border-white/20 bg-[#0B090E] ring-4 ring-[#0B090E] sm:-top-12 sm:h-24 sm:w-24">
            <Image
              src={
                frontUri ??
                (gender === "male" ? "/images/looksmax-male-model.png" : "/images/looksmax-female-model.png")
              }
              alt="Analyzed face avatar"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-5">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <p className="truncate text-xs font-medium text-zinc-300">{metric.label}</p>
                <p className="mt-0.5 text-[28px] font-extrabold leading-tight tracking-tight tabular-nums text-white sm:text-[32px]">
                  {metric.score}
                </p>
                <div
                  className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={metric.score}
                  aria-label={`${metric.label} ${metric.score} out of 100`}
                >
                  <div
                    className="lm-progress h-full rounded-full bg-[linear-gradient(90deg,#5618FE,#8B18FF)]"
                    style={{ width: `${metric.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xs font-medium tracking-wide text-zinc-600">
            rizz ai
          </p>
        </div>
      </div>

      {/* Twin White Action Pills: Save & Share */}
      <div
        className={`mt-5 w-full grid-cols-2 gap-3 lg:max-w-[420px] ${
          ratingSlide <= 1 ? "grid" : "hidden lg:grid"
        }`}
      >
        <button
          type="button"
          onClick={onSave}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>Save</span>
          <Download size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onShare}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>Share</span>
          <Send size={15} strokeWidth={2} className="shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* Secondary Panels: Carousel Slides 2 & 3 on Mobile, Side-by-Side 2-Column Row on Desktop */}
      <div className="w-full lg:mt-8 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
        {/* Card 2: Stacked Horizontal Feature Capsule Pills */}
        <div className={`mt-5 w-full space-y-3 lg:mt-0 ${ratingSlide === 2 ? "block" : "hidden lg:block"}`}>
          <h2
            className="hidden text-lg font-bold tracking-tight text-white lg:block"
            style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
          >
            your analysis
          </h2>
          {analysisRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 rounded-[22px] border border-white/5 bg-[#16151B] px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <span className="text-xs font-medium text-zinc-400 sm:text-sm">{row.label}</span>
              <span className="text-right text-xs font-bold text-white sm:text-sm">{row.value}</span>
            </div>
          ))}

          <button
            type="button"
            onClick={onShare}
            className="mt-2 block w-full cursor-pointer py-2 text-center text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-200"
          >
            tap to share with your friends
          </button>
        </div>

        {/* Card 3: Facial Geometry Ratios & Quick Priorities */}
        <div className={`mt-5 w-full space-y-4 lg:mt-0 ${ratingSlide === 3 ? "block" : "hidden lg:block"}`}>
          <h2
            className="hidden text-lg font-bold tracking-tight text-white lg:block"
            style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
          >
            Ratios &amp; focus
          </h2>
          <div className="rounded-[24px] border border-white/15 bg-[#121116] p-4 sm:p-5">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
              style={{ fontFamily: "var(--font-lm-mono), monospace" }}
            >
              FACIAL GEOMETRY READOUT
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              {geometryRows.map((row) => (
                <div key={row.label} className="rounded-xl border border-zinc-800 bg-[#0B090E] p-3">
                  <dt className="text-xs text-zinc-400">{row.label}</dt>
                  <dd
                    className="mt-1 text-base font-bold tabular-nums text-white"
                    style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[24px] border border-white/15 bg-[#121116] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-white">Focus recommendations</p>
              <Link
                href="/looksmaxing/tips"
                className="text-xs font-semibold text-[#B620FF] hover:text-white"
              >
                200+ tips
              </Link>
            </div>
            <ul className="mt-3 space-y-2.5">
              {glowTips.map((tip) => (
                <li key={tip.id} className="rounded-xl border border-zinc-800 bg-[#0B090E] px-3.5 py-2.5">
                  <p className="text-xs font-semibold text-white">{tip.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-zinc-400">{tip.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile Carousel Controls + Dots */}
      <div className="mt-4 flex items-center justify-center gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => onChangeSlide(Math.max(0, ratingSlide - 1) as 0 | 1 | 2 | 3)}
          disabled={ratingSlide === 0}
          aria-label="Previous ratings slide"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white disabled:opacity-25"
        >
          <ChevronLeft size={16} strokeWidth={1.85} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Ratings slides">
          {[0, 1, 2, 3].map((idx) => {
            const slideIdx = idx as 0 | 1 | 2 | 3;
            const active = ratingSlide === slideIdx;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ratings slide ${idx + 1}`}
                onClick={() => onChangeSlide(slideIdx)}
                className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${
                  active ? "bg-white" : "bg-zinc-600 hover:bg-zinc-400"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onChangeSlide(Math.min(3, ratingSlide + 1) as 0 | 1 | 2 | 3)}
          disabled={ratingSlide === 3}
          aria-label="Next ratings slide"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white disabled:opacity-25"
        >
          <ChevronRight size={16} strokeWidth={1.85} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

const FACE_MESH_PRESETS: Record<
  Gender,
  {
    boxClass: string;
    viewBox: string;
    clipPathId: string;
    outline: string;
    meridians: string[];
    parallels: string[];
    strokeWidth: number;
  }
> = {
  male: {
    boxClass: "aspect-[184/274] w-full -top-[9%]",
    viewBox: "0 0 184 274",
    clipPathId: "faceMeshOvalClipMale",
    outline:
      "M98 63 C117 63 134 72 141 91 C144 106 142 123 135 139 C131 154 119 168 101 171 C84 169 72 155 65 139 C59 123 57 106 59 91 C64 72 80 63 98 63 Z",
    meridians: [
      "M98 62 Q99.5 117 101 172",
      "M87 63 Q87 117 92 169",
      "M109 63 Q112 117 110 169",
      "M76 67 Q73 118 81 162",
      "M121 66 Q125 118 121 162",
      "M67 74 Q60 118 70 148",
      "M131 73 Q138 118 130 149",
    ],
    parallels: [
      "M65 76 Q98 70 134 75",
      "M60 88 Q98.5 83 141 87",
      "M58 98 Q99.5 93 143 96",
      "M59 111 Q99.5 106 142 109",
      "M61 125 Q99.5 120 139 123",
      "M65 142 Q100 139 134 140",
      "M73 156 Q100.5 155 128 154",
    ],
    strokeWidth: 0.54,
  },
  female: {
    boxClass: "aspect-[1376/2975] w-full -top-[26%]",
    viewBox: "0 0 138 298",
    clipPathId: "faceMeshOvalClipFemale",
    outline:
      "M59 76 C73 75 86 81 91 94 C96 108 96.5 125 91 141 C88 152 81.5 159.5 73 160 C65 160.5 55.5 151.5 49 139 C43.5 127 40.5 110 41.5 95 C42.5 83 49 77 59 76 Z",
    meridians: [
      "M59 75 Q65 118 73 161",
      "M53 76 Q55 119 66 159",
      "M66 75 Q75.5 116 79.5 157",
      "M48 78 Q48.5 120 59 153",
      "M74 76 Q85.5 114 85.5 151",
      "M44 83 Q43 118 53.5 146",
      "M82 81 Q93 113 90 143",
    ],
    parallels: [
      "M43 86 Q61 80 86 82",
      "M40 96 Q63 89 92 89",
      "M40 107 Q65 100 96 99",
      "M41 118 Q67 111 97 110",
      "M43 129 Q68 122 96 120",
      "M47 141 Q70 136 93 134",
      "M53 151 Q71.5 148 88.5 145",
    ],
    strokeWidth: 0.42,
  },
};

function HeroFacePreview({
  gender,
  modelSrc,
  boostContrast,
  showMesh,
}: {
  gender: Gender;
  modelSrc: string;
  boostContrast: boolean;
  showMesh: boolean;
}) {
  const preset = FACE_MESH_PRESETS[gender];
  return (
    <div className={`pointer-events-none absolute inset-x-0 ${preset.boxClass}`}>
      <Image
        src={modelSrc}
        alt={`${gender === "male" ? "Male" : "Female"} facial analysis scan preview`}
        fill
        priority
        sizes="(max-width: 440px) 100vw, 420px"
        className={`object-cover transition-all duration-300 ${
          boostContrast ? "contrast-110 saturate-110" : ""
        }`}
      />

      {showMesh && (
        <svg viewBox={preset.viewBox} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <clipPath id={preset.clipPathId}>
              <path d={preset.outline} />
            </clipPath>
          </defs>

          <g
            clipPath={`url(#${preset.clipPathId})`}
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth={preset.strokeWidth}
          >
            {preset.meridians.map((d) => (
              <path key={d} d={d} />
            ))}
            {preset.parallels.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          <path
            d={preset.outline}
            fill="none"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth={preset.strokeWidth * 1.15}
          />
        </svg>
      )}
    </div>
  );
}
