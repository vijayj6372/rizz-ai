"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CircleAlert,
  CircleCheck,
  Download,
  ImageIcon,
  Link2,
  Loader2,
  MessageCircle,
  MessageCircleMore,
  RefreshCw,
  Scan,
  Scissors,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sun,
  Trash2,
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
  tierFor,
  type Gender,
  type GlowTip,
  type LookProfile,
} from "@/lib/looksmaxing/profile";

type DockTab = "scan" | "daily" | "coach";

const DAILY_STORAGE_KEY = "rizz_looksmax_daily";

const DAILY_HABITS = [
  {
    id: "cleanser-spf",
    title: "AM cleanser + SPF 50",
    detail: "Gentle facial wash followed by broad-spectrum sunscreen.",
  },
  {
    id: "posture-neck",
    title: "Chin tuck & upright posture",
    detail: "Reset forward head drift during desk sessions.",
  },
  {
    id: "hydration",
    title: "Hydration & low sodium",
    detail: "Steady water intake helps lower overnight under-eye puffiness.",
  },
  {
    id: "pm-moisturizer",
    title: "Night cleanse + moisturiser",
    detail: "Simple barrier repair before bed keeps skin tone uniform.",
  },
  {
    id: "sleep",
    title: "7.5+ hours quality sleep",
    detail: "Dark cool room to soften morning dark circles.",
  },
] as const;

const COACH_TOPICS = [
  {
    id: "jawline",
    label: "Jawline definition",
    advice:
      "Consistent strength training, lower dietary sodium before photos, cleaner neck posture, and sharp cheek/neck facial hair lines create clearer lower-third contrast.",
  },
  {
    id: "skin",
    label: "Clear skin routine",
    advice:
      "Stick to three basics for 6 weeks before adding actives: gentle cleanser, plain daily moisturiser, and AM SPF 50 sunscreen.",
  },
  {
    id: "hair",
    label: "Hair & proportions",
    advice:
      "Round faces benefit from added crown height and tapered sides; oblong faces balance better with soft forehead texture and medium side volume.",
  },
  {
    id: "photos",
    label: "Better dating photos",
    advice:
      "Face an indirect window at eye height, avoid wide-angle distortion close to the lens, and drop harsh overhead shadows.",
  },
] as const;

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

const TIP_ICONS: Record<string, LucideIcon> = {
  beard: UserRound,
  lips: Smile,
  brows: Scissors,
  cheeks: UserRound,
  skin: Sun,
  fitness: UserRound,
  teeth: Smile,
  spf: ShieldCheck,
  hair: Scissors,
  texture: Sun,
};

const MAX_BYTES = 12 * 1024 * 1024;

export function LooksmaxStudio() {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const selfieInputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [dockTab, setDockTab] = useState<DockTab>("scan");
  const [activeSlide, setActiveSlide] = useState<0 | 1 | 2>(0);
  const [scanOpen, setScanOpen] = useState(false);

  const [gender, setGender] = useState<Gender>("male");
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [showWebcam, setShowWebcam] = useState(false);
  const [phase, setPhase] = useState<"idle" | "loading" | "result">("idle");
  const [loadStage, setLoadStage] = useState(0);
  const [profile, setProfile] = useState<LookProfile | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [shareOpen, setShareOpen] = useState(false);

  const [dailyDone, setDailyDone] = useState<Record<string, boolean>>({});
  const [coachTopic, setCoachTopic] = useState<string>(COACH_TOPICS[0].id);

  const stopWebcam = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setShowWebcam(false);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOOKSMAX_ONBOARDING_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<LooksmaxOnboardingState>;
        if (parsed.gender === "male" || parsed.gender === "female") {
          setGender(parsed.gender);
        }
        if (typeof parsed.referralCode === "string" && parsed.referralCode.trim()) {
          setReferralCode(parsed.referralCode.trim());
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
        /* Ignore storage errors */
      }
      return next;
    });
  };

  const showToast = (message: string) => {
    setToastMsg(message);
    setToastVisible(true);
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
      setPhotoUri(result);
      setFileName(file.name);
      setPhase("idle");
      setScanOpen(true);
    };
    reader.onerror = () => setUploadError("Unable to read that image.");
    reader.readAsDataURL(file);
  };

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) acceptFile(file);
  };

  const clearPhoto = () => {
    setPhotoUri(null);
    setFileName(null);
    setPhase("idle");
    setUploadError(null);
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
    setPhotoUri(canvas.toDataURL("image/jpeg"));
    setFileName("selfie.jpg");
    setPhase("idle");
    setUploadError(null);
    stopWebcam();
  };

  const runAnalysis = async () => {
    if (!photoUri) {
      setUploadError("Add a photo first.");
      return;
    }
    setUploadError(null);
    setPhase("loading");
    for (let i = 0; i < LOADING_STAGES.length; i++) {
      setLoadStage(i);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
    setProfile(buildLookProfile());
    setPhase("result");
    setScanOpen(false);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      document.getElementById("looksmax-results")?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const resetForNewPhoto = () => {
    stopWebcam();
    clearPhoto();
    setProfile(null);
    setDockTab("scan");
    setScanOpen(true);
  };

  const saveAnalysisLocally = (next: LookProfile) => {
    const record = {
      savedAt: new Date().toISOString(),
      scores: next.scores,
      faceData: next.faceData,
      glowTips: next.glowTips.map((tip) => tip.title),
    };
    const existing = localStorage.getItem("rizz_saved_analyses");
    let list: unknown[] = [];
    try {
      list = existing ? JSON.parse(existing) : [];
      if (!Array.isArray(list)) list = [];
    } catch {
      list = [];
    }
    list.unshift(record);
    if (list.length > 20) list.splice(20);
    localStorage.setItem("rizz_saved_analyses", JSON.stringify(list));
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
      saveAnalysisLocally(profile);
      showToast("Saved locally on this device.");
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
  const completedCount = DAILY_HABITS.filter((item) => dailyDone[item.id]).length;
  const activeCoachItem = COACH_TOPICS.find((t) => t.id === coachTopic) ?? COACH_TOPICS[0];

  return (
    <div
      className="flex min-h-dvh w-full flex-col justify-between bg-[#0B090E] text-zinc-100"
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

      {/* Discrete Top Utility Row */}
      <div className="mx-auto flex w-full max-w-[420px] items-center justify-between px-5 pt-4">
        <Link
          href="/looksmaxing"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ArrowLeft size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>Looksmaxing</span>
        </Link>

        <Link
          href="/looksmaxing/onboarding"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <SlidersHorizontal size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>{gender === "female" ? "Female" : "Male"}</span>
          {referralCode && (
            <span
              className="ml-1 text-[11px] tabular-nums text-zinc-600"
              style={{ fontFamily: "var(--font-lm-mono), monospace" }}
            >
              · {referralCode}
            </span>
          )}
        </Link>
      </div>

      {/* Main Content Stage */}
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-4">
        {dockTab === "scan" && phase === "result" && profile ? (
          <div className="mx-auto w-full max-w-[1060px] py-4">
            <Results
              gender={gender}
              photoUri={photoUri}
              profile={profile}
              cardRef={cardRef}
              onSave={downloadCard}
              onShare={shareScore}
              onReset={resetForNewPhoto}
            />
          </div>
        ) : dockTab === "scan" ? (
          <div className="mx-auto flex w-full max-w-[400px] flex-col items-center">
            {/* Top Mode Tabs: Face scan | You as a 10 */}
            <nav
              aria-label="Scan modes"
              className="mb-5 grid w-full grid-cols-2 items-center text-center"
            >
              <button
                type="button"
                onClick={() => {
                  setScanOpen(false);
                  setActiveSlide(0);
                }}
                className={`cursor-pointer py-1.5 text-[21px] font-semibold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  !isTenTabActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                }`}
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif" }}
              >
                Face scan
              </button>
              <button
                type="button"
                onClick={() => {
                  setScanOpen(false);
                  setActiveSlide(1);
                }}
                className={`cursor-pointer py-1.5 text-[21px] font-semibold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isTenTabActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                }`}
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif" }}
              >
                You as a 10
              </button>
            </nav>

            {scanOpen ? (
              <section
                aria-label="Upload or capture photo"
                className="w-full rounded-[28px] border border-zinc-800/90 bg-[#100E14] p-5 text-zinc-100"
              >
                <div className="flex items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                  <button
                    type="button"
                    disabled={phase === "loading"}
                    onClick={() => {
                      stopWebcam();
                      setScanOpen(false);
                    }}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100 disabled:opacity-40"
                  >
                    <ArrowLeft size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                    <span>Back</span>
                  </button>

                  <div
                    className="inline-flex rounded-full border border-zinc-800 bg-[#0A090D] p-1"
                    role="group"
                    aria-label="Profile selection"
                  >
                    {(["male", "female"] as const).map((option) => {
                      const selected = gender === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          disabled={phase === "loading"}
                          onClick={() => setGender(option)}
                          className={`inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                            selected
                              ? "bg-zinc-50 text-zinc-950"
                              : "text-zinc-400 hover:text-zinc-100"
                          }`}
                        >
                          <span>{option === "male" ? "Male" : "Female"}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  {showWebcam ? (
                    <div className="space-y-4">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-800 bg-[#050507]">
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
                      <div className="flex gap-2.5">
                        <button
                          type="button"
                          onClick={captureSelfie}
                          className={`inline-flex min-h-12 flex-1 items-center justify-center px-5 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                        >
                          Capture
                        </button>
                        <button
                          type="button"
                          onClick={stopWebcam}
                          className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : photoUri ? (
                    <div className="space-y-4">
                      <div className="relative aspect-[3/3.4] overflow-hidden rounded-2xl border border-zinc-800 bg-[#050507]">
                        <Image
                          src={photoUri}
                          alt="Selected face photo preview"
                          fill
                          unoptimized
                          className="object-contain"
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

                      {fileName && (
                        <p className="truncate text-center text-xs text-zinc-400">{fileName}</p>
                      )}

                      <button
                        type="button"
                        onClick={runAnalysis}
                        disabled={phase === "loading"}
                        className={`inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 px-6 text-base ${LOOKSMAX_VIOLET_PILL_STYLE} disabled:opacity-60`}
                      >
                        {phase === "loading" ? (
                          <>
                            <Loader2 size={16} className="animate-spin shrink-0" aria-hidden="true" />
                            <span>Scanning...</span>
                          </>
                        ) : (
                          <span>Analyze photo</span>
                        )}
                      </button>

                      {phase !== "loading" && (
                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                          >
                            <RefreshCw size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                            <span>Change</span>
                          </button>
                          <button
                            type="button"
                            onClick={clearPhoto}
                            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                          >
                            <Trash2 size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div
                        className={`flex min-h-[250px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-10 text-center transition-colors ${
                          dragOver
                            ? "border-[#9E32FF] bg-[#161220]"
                            : "border-zinc-700 bg-[#0A090D] hover:border-zinc-500"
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
                        aria-label="Select a photo file"
                      >
                        <ImageIcon size={24} strokeWidth={1.75} className="shrink-0 text-[#B620FF]" aria-hidden="true" />
                        <span className="mt-3 text-sm font-medium text-zinc-200">Select or drop a photo</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 px-4 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                        >
                          <ImageIcon size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                          <span>Upload</span>
                        </button>
                        <button
                          type="button"
                          onClick={openWebcam}
                          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                        >
                          <Camera size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                          <span>Camera</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {uploadError && (
                    <p role="alert" className="mt-4 flex items-start gap-2 text-xs text-rose-400">
                      <CircleAlert size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{uploadError}</span>
                    </p>
                  )}
                </div>
              </section>
            ) : (
              <>
                {/* Main Featured Face Scan Hero Card */}
                <section
                  aria-label={activeCard.cta}
                  className="relative flex aspect-[3/4.25] w-full flex-col justify-end overflow-hidden rounded-[28px] border border-zinc-800/80 bg-[#050507]"
                >
                  <Image
                    src="/images/looksmax-hero.jpg"
                    alt="Facial analysis scan preview"
                    fill
                    priority
                    sizes="(max-width: 440px) 100vw, 400px"
                    className={`object-cover object-top transition-all duration-300 ${
                      activeSlide === 1 ? "contrast-110 saturate-110" : ""
                    }`}
                  />

                  {/* Delicate 3D Facial Contour Wireframe Mesh Overlay aligned to portrait */}
                  {activeCard.mesh && (
                    <svg
                      viewBox="0 0 360 510"
                      preserveAspectRatio="xMidYMid slice"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <defs>
                        <clipPath id="faceMeshOvalClip">
                          <path d="M180 80 C230 80 256 124 252 178 C248 228 226 274 180 288 C134 274 112 228 108 178 C104 124 130 80 180 80 Z" />
                        </clipPath>
                      </defs>

                      <g clipPath="url(#faceMeshOvalClip)" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="0.9">
                        {/* Vertical meridian contour curves */}
                        <path d="M180 78 L180 290" />
                        <path d="M162 80 Q154 184 164 286" />
                        <path d="M198 80 Q206 184 196 286" />
                        <path d="M142 88 Q130 184 146 278" />
                        <path d="M218 88 Q230 184 214 278" />
                        <path d="M124 106 Q110 184 132 266" />
                        <path d="M236 106 Q250 184 228 266" />

                        {/* Horizontal contour arcs */}
                        <path d="M118 106 Q180 94 242 106" />
                        <path d="M110 128 Q180 114 250 128" />
                        <path d="M106 150 Q180 136 254 150" />
                        <path d="M106 174 Q180 162 254 174" />
                        <path d="M108 198 Q180 188 252 198" />
                        <path d="M114 222 Q180 215 246 222" />
                        <path d="M124 246 Q180 242 236 246" />
                        <path d="M138 268 Q180 267 222 268" />
                      </g>

                      {/* Clean outer wireframe silhouette */}
                      <path
                        d="M180 80 C230 80 256 124 252 178 C248 228 226 274 180 288 C134 274 112 228 108 178 C104 124 130 80 180 80 Z"
                        fill="none"
                        stroke="rgba(255,255,255,0.48)"
                        strokeWidth="1"
                      />
                    </svg>
                  )}

                  {/* Smooth Bottom Black Gradient Backdrop */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(5,5,7,0.04) 36%, rgba(5,5,7,0.78) 62%, #050507 76%)",
                    }}
                  />

                  {/* Bottom Card Copy & Action Pill */}
                  <div className="relative z-10 px-5 pb-6 text-center">
                    <h1
                      className="text-[22px] font-semibold leading-[1.22] tracking-tight text-white sm:text-[24px]"
                      style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
                    >
                      {activeCard.headingLine1}
                      <br />
                      {activeCard.headingLine2}
                    </h1>

                    <button
                      type="button"
                      onClick={() => setScanOpen(true)}
                      className={`mt-5 inline-flex min-h-[56px] w-full items-center justify-center px-6 text-base ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                    >
                      {activeCard.cta}
                    </button>
                  </div>
                </section>

                {/* 3-Dot Carousel Indicator */}
                <div
                  className="mt-5 flex items-center justify-center gap-2.5"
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
              </>
            )}
          </div>
        ) : dockTab === "daily" ? (
          <section aria-label="Daily checklist" className="mx-auto w-full max-w-[400px] py-2">
            <div className="flex items-baseline justify-between border-b border-zinc-800 pb-4">
              <div>
                <h1
                  className="text-2xl font-semibold tracking-tight text-white"
                  style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
                >
                  Daily routine
                </h1>
                <p className="mt-1 text-xs text-zinc-400">Saved locally in your browser.</p>
              </div>
              <span
                className="text-xs font-semibold tabular-nums text-[#B620FF]"
                style={{ fontFamily: "var(--font-lm-mono), monospace" }}
              >
                {completedCount} / {DAILY_HABITS.length}
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {DAILY_HABITS.map((habit) => {
                const checked = Boolean(dailyDone[habit.id]);
                return (
                  <li key={habit.id}>
                    <button
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleDailyHabit(habit.id)}
                      className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-colors ${
                        checked
                          ? "border-[#8510FF]/70 bg-[#15101F]"
                          : "border-zinc-800 bg-[#110F16] hover:border-zinc-700"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          checked
                            ? "border-[#B620FF] bg-[#8510FF] text-white"
                            : "border-zinc-600 text-transparent"
                        }`}
                      >
                        <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-zinc-100">{habit.title}</p>
                        <p className="mt-0.5 text-xs leading-5 text-zinc-400">{habit.detail}</p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : (
          <section aria-label="Looksmaxing coach" className="mx-auto w-full max-w-[400px] py-2">
            <h1
              className="text-2xl font-semibold tracking-tight text-white"
              style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FFFFFF" }}
            >
              Coach notes
            </h1>
            <p className="mt-1 text-xs text-zinc-400">Select a focus area for practical steps.</p>

            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Coach topics">
              {COACH_TOPICS.map((topic) => {
                const selected = topic.id === activeCoachItem.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCoachTopic(topic.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selected
                        ? "border-white/70 bg-[#8510FF] text-white"
                        : "border-zinc-800 bg-[#110F16] text-zinc-300 hover:border-zinc-700"
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <article className="mt-4 rounded-2xl border border-zinc-800 bg-[#110F16] p-5">
              <h2
                className="text-base font-semibold text-zinc-100"
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FAFAFA" }}
              >
                {activeCoachItem.label}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{activeCoachItem.advice}</p>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setDockTab("scan");
                    setScanOpen(true);
                  }}
                  className={`inline-flex min-h-12 w-full items-center justify-center px-5 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
                >
                  Begin face scan
                </button>
                <Link
                  href="/looksmaxing/tips"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                >
                  <span>Browse 200+ free tips</span>
                  <ArrowRight size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </section>
        )}
      </main>

      {/* Bottom 3-Item App Navigation Dock: scan | daily | coach */}
      <footer className="mx-auto w-full max-w-[400px] px-4 pt-2 pb-6">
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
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

function Results({
  gender,
  photoUri,
  profile,
  cardRef,
  onSave,
  onShare,
  onReset,
}: {
  gender: Gender;
  photoUri: string | null;
  profile: LookProfile;
  cardRef: React.RefObject<HTMLDivElement | null>;
  onSave: () => void;
  onShare: () => void;
  onReset: () => void;
}) {
  const { scores, faceData, geometry, glowTips, percentile } = profile;
  const genderLabel = gender === "female" ? "Femininity" : "Masculinity";
  const tier = tierFor(scores.overall);

  const metrics = [
    { label: "Overall", score: scores.overall, note: "Combined profile score across your four primary bands." },
    { label: "Potential", score: scores.potential, note: "Illustrative headroom ceiling with consistent habits." },
    { label: genderLabel, score: scores.masculinity, note: "Styling cue calibrated to your selected profile." },
    { label: "Skin quality", score: scores.skinQuality, note: "Surface presentation band, not a clinical dermatology reading." },
    { label: "Jawline", score: scores.jawline, note: "Lower-third visual contrast note, not a skeletal measurement." },
    { label: "Cheekbones", score: scores.cheekBones, note: "Midface contour note, not a cranial bone scan." },
  ];
  const strengths = metrics.filter((item) => item.label !== "Potential" && item.score >= 70);
  const opportunities = metrics.filter((item) => item.label !== "Potential" && item.score < 65);

  const geometryRows = [
    { label: "Face W / H", value: geometry.faceWidthHeight },
    { label: "Symmetry", value: geometry.symmetryOffset },
    { label: "Canthal tilt", value: geometry.canthalTiltDeg },
    { label: "Jaw / cheek", value: geometry.jawToCheek },
  ];

  const traits = [
    { label: "Canthal tilt", value: faceData.canthalTilt },
    { label: "Face shape", value: faceData.faceShape },
    { label: "Eye shape", value: faceData.eyeShape },
    { label: "Eye type", value: faceData.eyeType },
    { label: "Jaw width", value: faceData.jawWidth },
    { label: "Nose shape", value: faceData.noseShape },
  ];

  return (
    <div id="looksmax-results" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4A359]"
            style={{ fontFamily: "var(--font-lm-mono), monospace" }}
          >
            COMPLETE FREE REPORT
          </p>
          <h1
            className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
            style={{ fontFamily: "var(--font-lm-serif), Georgia, serif", color: "#FAFAFA" }}
          >
            Your look profile
          </h1>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-5 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
        >
          <RefreshCw size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>New photo</span>
        </button>
      </div>

      <div ref={cardRef} className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#0D0D10] p-5 text-zinc-100 sm:p-7">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <div className="flex items-center gap-4">
              {photoUri ? (
                <Image
                  src={photoUri}
                  alt="Analyzed face thumbnail"
                  width={64}
                  height={64}
                  unoptimized
                  className="h-16 w-16 rounded-full border border-zinc-700 object-cover"
                />
              ) : (
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400">
                  <UserRound size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">
                    Overall Score
                  </p>
                  <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-medium text-[#D4A359]">
                    {tier.label}
                  </span>
                </div>
                <p
                  className="mt-0.5 text-5xl font-semibold leading-none tracking-tight tabular-nums text-zinc-50"
                  style={{ fontFamily: "var(--font-lm-serif), Georgia, serif" }}
                >
                  {scores.overall}
                  <span className="ml-1 text-base font-normal text-zinc-500">/ 100</span>
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
              Generated locally in your browser (top {Math.max(1, 100 - percentile)}% of this page&apos;s internal band; sits above {percentile}% of the range).
            </p>

            <div className="mt-4 rounded-xl border border-zinc-800 bg-[#111114] p-4">
              <BellCurveView score={scores.overall} tone="dark" />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                  Category Scores
                </h2>
                <span className="text-xs tabular-nums text-zinc-500">Free full breakdown</span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {metrics.map((metric) => (
                  <article
                    key={metric.label}
                    className="rounded-xl border border-zinc-800 bg-[#111114] px-3.5 py-3"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xs font-medium text-zinc-400">{metric.label}</h3>
                      <span
                        className="text-lg font-semibold tabular-nums text-zinc-100"
                        style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                      >
                        {metric.score}
                      </span>
                    </div>
                    <div
                      className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-800"
                      role="meter"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={metric.score}
                      aria-label={`${metric.label} ${metric.score} out of 100`}
                    >
                      <div
                        className="lm-progress h-full rounded-full bg-[#D4A359]"
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-4 text-zinc-950 sm:p-5">
              <div className="flex items-center justify-between pb-2.5">
                <span
                  className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
                  style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                >
                  FACIAL GEOMETRY READOUT
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4A359]" aria-hidden="true" />
              </div>
              <dl className="grid grid-cols-2 gap-x-6 divide-y divide-zinc-200 border-t border-zinc-200">
                {geometryRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-2">
                    <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600">
                      <span className="h-1 w-1 rounded-full bg-[#D4A359]" aria-hidden="true" />
                      {row.label}
                    </dt>
                    <dd
                      className="text-sm font-semibold tabular-nums text-zinc-950"
                      style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 border-t border-zinc-800 pt-5 sm:flex-row">
          <button
            type="button"
            onClick={onSave}
            className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 px-5 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
          >
            <Download size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>Save PNG Scorecard — Free</span>
          </button>
          <button
            type="button"
            onClick={onShare}
            className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-5 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Share2 size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>Share Score</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <InsightList
          title="Strengths"
          empty="No single metric landed above 70 in this pass — consistent habits raise your overall balance."
          items={strengths.map((item) => `${item.label} landed in the stronger band (${item.score}/100).`)}
        />
        <InsightList
          title="Focus areas"
          empty="Every metric cleared the baseline band this run. Keep consistent daily habits below."
          items={opportunities.map((item) => `${item.label} has the clearest room to sharpen with daily routine tweaks.`)}
        />
      </div>

      <section className="rounded-2xl border border-zinc-800 bg-[#111114] p-5 sm:p-6" aria-labelledby="traits-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="traits-heading" className="text-lg font-semibold tracking-tight text-zinc-100">
            Structural feature notes
          </h2>
          <span className="text-xs text-zinc-500">Illustrative browser labels</span>
        </div>
        <dl className="mt-4 grid divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800 sm:grid-cols-2 sm:divide-y-0">
          {traits.map((trait, i) => (
            <div
              key={trait.label}
              className={`flex items-center justify-between gap-4 border-zinc-800 px-4 py-3.5 ${
                i < 4 ? "sm:border-b" : ""
              } ${i % 2 === 0 ? "sm:border-r" : ""}`}
            >
              <dt className="text-sm text-zinc-400">{trait.label}</dt>
              <dd className="text-sm font-semibold text-zinc-100">{trait.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-[#111114] p-5 sm:p-6" aria-labelledby="ideas-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="ideas-heading" className="text-lg font-semibold tracking-tight text-zinc-100">
            Free grooming &amp; styling plan
          </h2>
          <Link
            href="/looksmaxing/tips"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A359] hover:text-zinc-100"
          >
            <span>See all 200+ free tips</span>
            <ArrowRight size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
        <ol className="mt-4 divide-y divide-zinc-800 overflow-hidden rounded-xl border border-zinc-800">
          {glowTips.map((tip, idx) => (
            <TipRow key={tip.id} tip={tip} index={idx + 1} />
          ))}
        </ol>
      </section>

      <ul className="grid gap-2 text-xs leading-6 text-zinc-500 sm:grid-cols-2">
        {metrics.map((metric) => (
          <li key={metric.label}>
            <span className="font-medium text-zinc-300">{metric.label}:</span> {metric.note}
          </li>
        ))}
      </ul>
    </div>
  );
}

function InsightList({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-[#111114] p-5">
      <h2 className="text-base font-semibold tracking-tight text-zinc-100">{title}</h2>
      {items.length === 0 ? (
        <p className="mt-2.5 text-sm leading-6 text-zinc-400">{empty}</p>
      ) : (
        <ul className="mt-2.5 space-y-2 text-sm leading-6 text-zinc-300">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A359]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function TipRow({ tip, index }: { tip: GlowTip; index: number }) {
  const Icon = TIP_ICONS[tip.id] ?? UserRound;
  return (
    <li className="flex items-start gap-3.5 bg-[#0D0D10] px-4 py-4">
      <span
        className="mt-0.5 text-xs font-medium tabular-nums text-[#D4A359]"
        style={{ fontFamily: "var(--font-lm-mono), monospace" }}
      >
        0{index}
      </span>
      <div className="min-w-0 flex-1">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100">
          <Icon size={15} strokeWidth={1.75} className="shrink-0 text-zinc-300" aria-hidden="true" />
          <span>{tip.title}</span>
        </p>
        <p className="mt-1 text-sm leading-6 text-zinc-400">{tip.detail}</p>
      </div>
    </li>
  );
}
