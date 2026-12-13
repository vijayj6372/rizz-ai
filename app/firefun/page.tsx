"use client";

import React, { useState, useCallback, useRef } from "react";
import Link from "next/link";
import {
  Wand2,
  RotateCcw,
  Share2,
  Clock,
  Trash2,
  X,
  Heart,
  ShieldCheck,
  MessageCircle,
  Flame,
  Award,
  Users,
  AlertTriangle,
  Zap,
  CheckCircle2,
  User,
  Camera,
  Upload,
  ArrowRight,
  HelpCircle,
  Trophy,
  Copy,
  Calendar,
  Baby,
  Smile,
  Frown,
  Compass,
  Gift,
  Lightbulb,
  Rocket,
  Star,
  Target,
  Check,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { CopiedToast } from "@/components/CopiedToast";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useLanguage } from "@/context/LanguageContext";
import { formatMessage } from "@/lib/i18n";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  calculateLoveLife,
  getLocalizedFeatureModes,
  LoveLifeResult,
  FeatureMode,
  RadarPoint,
} from "@/data/loveLifeData";

const MODE_ICONS: Partial<Record<FeatureMode, typeof Flame>> = {
  "rate-couple": Heart,
  "rate-crush": Flame,
  "rate-bf": User,
  "rate-gf": Heart,
  "roast-ex": AlertTriangle,
  "rate-ex": ShieldCheck,
};

const PRESET_COUPLES = [
  { n1: "Alex Jean", n2: "Emma Dubois" },
  { n1: "Romeo", n2: "Juliet" },
  { n1: "Taylor", n2: "Travis" },
  { n1: "Barbie", n2: "Ken" },
];

const QUIZ_QUESTIONS = [
  {
    id: "loveLanguage",
    question: "What is your primary Love Language?",
    options: [
      { label: "Words of Affirmation", value: "words" },
      { label: "Quality Time", value: "time" },
      { label: "Physical Touch", value: "touch" },
      { label: "Acts of Service", value: "service" },
      { label: "Receiving Gifts", value: "gifts" },
    ],
  },
  {
    id: "communicationStyle",
    question: "How do you usually handle disagreement?",
    options: [
      { label: "Talk it out calmly immediately", value: "calm" },
      { label: "Need a moment to cool down first", value: "pause" },
      { label: "Use humor & warm hugs to defuse", value: "humor" },
      { label: "Write a long detailed message", value: "text" },
    ],
  },
  {
    id: "weekendVibe",
    question: "What's your dream ideal date?",
    options: [
      { label: "Cozy movie night & takeaway", value: "cozy" },
      { label: "Romantic candlelit dinner", value: "dinner" },
      { label: "Outdoor hiking adventure", value: "adventure" },
      { label: "Concert or night out on the town", value: "party" },
    ],
  },
  {
    id: "futureVision",
    question: "What is your top relationship goal?",
    options: [
      { label: "Build a lifetime marriage & family", value: "marriage" },
      { label: "Travel the world together", value: "travel" },
      { label: "Best friends & lifelong partners", value: "bFF" },
      { label: "Spur each other's career & personal growth", value: "growth" },
    ],
  },
];

// Helper pure SVG Radar Chart Component
function SvgRadarChart({ data, ariaLabel }: { data: RadarPoint[]; ariaLabel: string }) {
  const size = 260;
  const center = size / 2;
  const radius = 85;
  const count = data.length;

  const getCoordinates = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (value / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  const points = data
    .map((d, i) => {
      const { x, y } = getCoordinates(i, d.A);
      return `${x},${y}`;
    })
    .join(" ");

  const bgGridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <div className="flex flex-col items-center justify-center w-full py-2">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        style={{ width: "100%", maxWidth: size, height: "auto" }}
        role="img"
        aria-label={ariaLabel}
      >
        {/* Background Grid Concentric Polygons */}
        {bgGridLevels.map((lvl) => {
          const gridPoints = data
            .map((_, i) => {
              const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
              const r = radius * lvl;
              const x = center + r * Math.cos(angle);
              const y = center + r * Math.sin(angle);
              return `${x},${y}`;
            })
            .join(" ");
          return (
            <polygon
              key={lvl}
              points={gridPoints}
              fill="none"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="1"
              strokeDasharray={lvl === 1 ? "none" : "3 3"}
            />
          );
        })}

        {/* Axis Lines */}
        {data.map((_, i) => {
          const { x, y } = getCoordinates(i, 100);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="1"
            />
          );
        })}

        {/* Data Area Polygon */}
        <polygon
          points={points}
          fill="rgba(244, 63, 94, 0.35)"
          stroke="#F43F5E"
          strokeWidth="2.5"
        />

        {/* Data Points */}
        {data.map((d, i) => {
          const { x, y } = getCoordinates(i, d.A);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              fill="#FFF"
              stroke="#F43F5E"
              strokeWidth="2"
            />
          );
        })}

        {/* Labels */}
        {data.map((d, i) => {
          const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
          const labelRadius = radius + 22;
          const lx = center + labelRadius * Math.cos(angle);
          const ly = center + labelRadius * Math.sin(angle);
          return (
            <text
              key={i}
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#E2E8F0"
              fontSize="10"
              fontWeight="600"
            >
              {d.subject}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

export default function FireFunPage() {
  const { language, messages } = useLanguage();
  const ff = messages.fireFun;
  const ll = messages.loveLife;
  const c = messages.common;
  const featureModes = getLocalizedFeatureModes(language);

  // Current Selected Feature Mode
  const [selectedMode, setSelectedMode] = useState<FeatureMode>("rate-couple");
  const currentModeConfig =
    featureModes.find((m) => m.id === selectedMode) || featureModes[3] || featureModes[0];

  // Inputs - Empty by default with clear hint placeholders
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [photo1, setPhoto1] = useState<string | undefined>();
  const [photo2, setPhoto2] = useState<string | undefined>();

  // Photo Input Refs
  const fileInputRef1 = useRef<HTMLInputElement>(null);
  const fileInputRef2 = useRef<HTMLInputElement>(null);

  // Quiz Modal State
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  // Calculation State
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<LoveLifeResult | null>(null);
  const [displayScore, setDisplayScore] = useState(0);

  // Dynamic Label Helpers
  const p2Key =
    selectedMode === "rate-crush"
      ? "crush"
      : selectedMode === "rate-bf"
      ? "bf"
      : selectedMode === "rate-gf"
      ? "gf"
      : selectedMode.includes("ex")
      ? "ex"
      : "partner";
  const p2PhotoLabel = ff.uploadPhotoLabels[p2Key];
  const p2NamePlaceholder = ff.namePlaceholders[p2Key];

  // Results Dashboard Active Tab
  const [activeSuperTab, setActiveSuperTab] = useState<
    "marriage" | "fallsFirst" | "lovesMore" | "soulmates" | "roastEx" | "bonus"
  >("marriage");

  // History & Toast
  const [history, setHistory] = useLocalStorage<LoveLifeResult[]>(
    "fire_fun_history",
    []
  );
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  // Live re-localize current result when language changes
  React.useEffect(() => {
    if (result) {
      setResult(
        calculateLoveLife(
          result.name1,
          result.name2,
          result.featureMode,
          photo1,
          photo2,
          Object.keys(quizAnswers).length > 0 ? quizAnswers : undefined,
          language
        )
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  // Score Count Up Animation
  const animateScore = (target: number) => {
    setDisplayScore(0);
    const duration = 1000;
    const steps = 40;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const currentScore = Math.round(target * progress);
      setDisplayScore(currentScore);

      if (currentStep >= steps) {
        clearInterval(timer);
        setDisplayScore(target);
      }
    }, stepTime);
  };

  // Image Upload Handlers
  const handlePhotoUpload = (personIndex: 1 | 2, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (personIndex === 1) setPhoto1(dataUrl);
      else setPhoto2(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  // Calculate Action
  const handleCalculate = useCallback(
    (customAnswers?: Record<string, string>) => {
      const calcName1 = name1.trim() || ll.partner1Fallback;
      const calcName2 = currentModeConfig.showPerson2
        ? name2.trim() || ll.partner2Fallback
        : "";

      setIsCalculating(true);
      setTimeout(() => {
        const answers = customAnswers || quizAnswers;
        const res = calculateLoveLife(
          calcName1,
          calcName2,
          selectedMode,
          photo1,
          photo2,
          Object.keys(answers).length > 0 ? answers : undefined,
          language
        );

        setResult(res);
        setIsCalculating(false);
        animateScore(res.score);

        // Auto tab selection based on mode
        if (selectedMode === "roast-ex" || selectedMode === "rate-ex") {
          setActiveSuperTab("roastEx");
        } else {
          setActiveSuperTab("marriage");
        }

        // Save to LocalStorage History
        setHistory((prev) => {
          const filtered = prev.filter(
            (h) =>
              !(
                h.name1.toLowerCase() === res.name1.toLowerCase() &&
                h.name2.toLowerCase() === res.name2.toLowerCase() &&
                h.featureMode === res.featureMode
              )
          );
          return [res, ...filtered].slice(0, 30);
        });
      }, 700);
    },
    [name1, name2, selectedMode, photo1, photo2, quizAnswers, currentModeConfig, ll.partner1Fallback, ll.partner2Fallback, language, setHistory]
  );

  // Copy Action
  const handleCopySummary = () => {
    if (!result) return;
    const summaryText = `${ff.headerTitle}\n${currentModeConfig.title}\n${result.name1} & ${result.name2 || ll.partner2Fallback}\n${ff.matchIndex}: ${result.score}%\n\n${ff.marriageComp}: ${result.marriage.compatibility}%\n${ff.whoFallsFirstTitle}: ${result.whoFallsFirst.verdict}\n${ff.whoLovesMoreTitle}: ${result.whoLovesMore.verdict}\n${ff.soulmatesTitle}: ${result.soulmates.soulmateProbability}%`;
    navigator.clipboard.writeText(summaryText);
    setToastVisible(true);
  };

  const ActiveModeIcon = MODE_ICONS[currentModeConfig.id] ?? Flame;

  return (
    <PageLayout
      showBack={true}
      backHref="/"
      variant="dark"
      header={<HeaderTitle title={ff.headerTitle} />}
      rightAction={
        <button
          onClick={() => setHistoryOpen(true)}
          className="relative p-2 text-white/80 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full"
          title={ff.previousAnalyses}
        >
          <Clock size={20} />
          {history.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {history.length}
            </span>
          )}
        </button>
      }
    >
      <CopiedToast
        visible={toastVisible}
        message={ff.reportCopiedToast}
        onHide={() => setToastVisible(false)}
      />

      {/* Main Container */}
      <div className="w-full max-w-2xl mx-auto space-y-6 pb-20 text-white font-sans">
        {/* Hero Tagline */}
        <div className="text-center pt-1 pb-1">
          <h1
            className="text-white"
            style={{
              margin: 0,
              fontFamily: "LilitaOne, var(--font-lilita-one), cursive",
              fontSize: "clamp(26px, 7vw, 36px)",
              lineHeight: 1.15,
              letterSpacing: 0.3,
            }}
          >
            {ff.heading}
          </h1>
          <p className="text-xs md:text-sm text-slate-300 max-w-md mx-auto mt-2">
            {ff.tagline}
          </p>
        </div>

        {/* FEATURE MODES SELECTOR GRID */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-rose-300/80 flex items-center gap-1.5">
            <Compass size={14} /> {ff.selectFeatureMode}
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {featureModes.map((mode) => {
              const isSelected = selectedMode === mode.id;
              const ModeIcon = MODE_ICONS[mode.id] ?? Flame;
              return (
                <button
                  key={mode.id}
                  onClick={() => {
                    setSelectedMode(mode.id);
                    setResult(null);
                  }}
                  className={`relative text-left p-3 rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? "bg-gradient-to-br from-white/20 via-white/10 to-rose-500/20 border-rose-400/80 shadow-lg shadow-rose-500/20 ring-1 ring-rose-400/50 scale-[1.02]"
                      : "bg-slate-900/60 border-white/10 hover:border-white/20 hover:bg-slate-800/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <ModeIcon size={20} className="text-rose-400 shrink-0" aria-hidden="true" />
                    {isSelected && (
                      <span className="bg-rose-500 text-white p-0.5 rounded-full">
                        <Check size={12} strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <div className="mt-2">
                    <h3 className="text-xs md:text-sm font-bold text-white leading-tight">
                      {mode.title}
                    </h3>
                    <p className="text-[10px] text-slate-300 line-clamp-1 mt-0.5">
                      {mode.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* INPUT CARD */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 md:p-6 space-y-5">
          {/* Active Mode Banner */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <ActiveModeIcon size={20} className="text-rose-400 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-sm md:text-base font-bold text-white">
                  {currentModeConfig.title}
                </h2>
                <p className="text-xs text-rose-300">{currentModeConfig.subtitle}</p>
              </div>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300">
              {currentModeConfig.badge}
            </span>
          </div>

          {/* Hidden File Inputs */}
          <input
            type="file"
            ref={fileInputRef1}
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) handlePhotoUpload(1, e.target.files[0]);
            }}
          />
          <input
            type="file"
            ref={fileInputRef2}
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) handlePhotoUpload(2, e.target.files[0]);
            }}
          />

          {/* Name & Photo Slots Grid */}
          <div className={`grid gap-4 ${currentModeConfig.showPerson2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
            {/* Person A Slot */}
            <div className="space-y-2 bg-slate-950/40 p-3.5 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <User size={13} className="text-rose-400" />
                  {currentModeConfig.person1Label}
                </label>
                <button
                  type="button"
                  onClick={() => fileInputRef1.current?.click()}
                  className="text-[11px] font-semibold text-rose-300 hover:text-white flex items-center gap-1.5 bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/30 px-2.5 py-1 rounded-lg transition-all"
                >
                  <Camera size={13} />
                  <span>{ff.uploadYourPhoto}</span>
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef1.current?.click()}
                  className="group relative w-11 h-11 rounded-xl overflow-hidden border-2 border-dashed border-rose-400/40 hover:border-rose-400 bg-slate-800/80 flex items-center justify-center flex-shrink-0 transition-all"
                  title={ff.uploadYourPhoto}
                >
                  {photo1 ? (
                    <>
                      <img src={photo1} alt={ff.uploadYourPhoto} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <X size={14} className="text-white" />
                      </div>
                    </>
                  ) : (
                    <User size={18} className="text-rose-300 group-hover:scale-110 transition-transform" />
                  )}
                </button>
                <input
                  type="text"
                  value={name1}
                  onChange={(e) => setName1(e.target.value)}
                  placeholder={ll.enterYourName}
                  className="w-full bg-slate-950/90 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-400/70 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400/40 transition-all"
                />
              </div>
            </div>

            {/* Person B Slot (if applicable) */}
            {currentModeConfig.showPerson2 && (
              <div className="space-y-2 bg-slate-950/40 p-3.5 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Heart size={13} className="text-pink-400" />
                    {currentModeConfig.person2Label}
                  </label>
                  <button
                    type="button"
                    onClick={() => fileInputRef2.current?.click()}
                    className="text-[11px] font-semibold text-rose-300 hover:text-white flex items-center gap-1.5 bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/30 px-2.5 py-1 rounded-lg transition-all"
                  >
                    <Camera size={13} />
                    <span>{p2PhotoLabel}</span>
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef2.current?.click()}
                    className="group relative w-11 h-11 rounded-xl overflow-hidden border-2 border-dashed border-pink-400/40 hover:border-pink-400 bg-slate-800/80 flex items-center justify-center flex-shrink-0 transition-all"
                    title={p2PhotoLabel}
                  >
                    {photo2 ? (
                      <>
                        <img src={photo2} alt={p2PhotoLabel} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <X size={14} className="text-white" />
                        </div>
                      </>
                    ) : (
                      <Heart size={18} className="text-pink-300 group-hover:scale-110 transition-transform" />
                    )}
                  </button>
                  <input
                    type="text"
                    value={name2}
                    onChange={(e) => setName2(e.target.value)}
                    placeholder={p2NamePlaceholder}
                    className="w-full bg-slate-950/90 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-400/70 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400/40 transition-all"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Quick Preset Couples */}
          <div className="pt-1">
            <span className="text-[11px] font-semibold text-slate-400">{ff.quickTryPresets}</span>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {PRESET_COUPLES.map((c, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setName1(c.n1);
                    setName2(c.n2);
                  }}
                  className="text-xs bg-white/5 hover:bg-rose-500/20 hover:text-rose-300 text-slate-300 border border-white/10 px-2.5 py-1 rounded-full transition-colors"
                >
                  {c.n1} &amp; {c.n2}
                </button>
              ))}
            </div>
          </div>

          {/* Quiz Option & Calculate Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2">
            <button
              onClick={() => {
                setQuizStep(0);
                setIsQuizOpen(true);
              }}
              className="md:col-span-1 bg-white/10 hover:bg-white/15 border border-white/20 text-white py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <HelpCircle size={16} className="text-amber-300" />
              {Object.keys(quizAnswers).length > 0
                ? formatMessage(ff.quizAnswered, {
                    answered: Object.keys(quizAnswers).length,
                    total: ff.quizQuestions.length,
                  })
                : ff.takeLoveQuiz}
            </button>

            <button
              onClick={() => handleCalculate()}
              disabled={isCalculating}
              className="md:col-span-2 bg-[#FF5B72] hover:bg-[#e84b62] text-white font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-50 transition-colors"
            >
              {isCalculating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {ff.calculatingBtn}
                </>
              ) : (
                <>
                  <Flame size={18} strokeWidth={1.75} className="shrink-0" />
                  {ff.calculateBtn}
                </>
              )}
            </button>
          </div>
        </div>

        {/* RESULTS DASHBOARD */}
        {result && (
          <div className="space-y-6 pt-2 animate-fadeIn">
            {/* HERO SCORE CARD */}
            <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center space-y-4 overflow-hidden">

              {/* Names Header */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-sm font-semibold text-rose-200">
                <span>{result.name1}</span>
                <Heart size={14} className="text-rose-500 fill-rose-500 animate-pulse" />
                <span>{result.name2 || ll.partner2Fallback}</span>
              </div>

              {/* Circular Animated Score Ring */}
              <div className="relative w-40 h-40 mx-auto flex items-center justify-center my-2">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="url(#scoreGradientFireFun)"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={264}
                    strokeDashoffset={264 - (264 * displayScore) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-75 ease-out"
                  />
                  <defs>
                    <linearGradient id="scoreGradientFireFun" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F43F5E" />
                      <stop offset="50%" stopColor="#EC4899" />
                      <stop offset="100%" stopColor="#6366F1" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-rose-200">
                    {displayScore}%
                  </span>
                  <span className="text-[10px] uppercase font-bold text-rose-300/80 tracking-widest mt-0.5">
                    {ff.matchIndex}
                  </span>
                </div>
              </div>

              <p className="text-sm font-semibold text-rose-200 max-w-md mx-auto">
                {result.compatibilityDesc}
              </p>

              {/* Quick Actions */}
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={handleCopySummary}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <Copy size={14} /> {ff.copyReport}
                </button>
                <button
                  onClick={() => setShareOpen(true)}
                  className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-rose-500/30 transition-colors"
                >
                  <Share2 size={14} /> {ff.shareCard}
                </button>
              </div>
            </div>

            {/* SUPER FEATURES MODULE NAVIGATION TABS */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-300/80 flex items-center gap-1.5">
                  <Trophy size={14} /> {ff.superFeaturesHeading}
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                <button
                  onClick={() => setActiveSuperTab("marriage")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    activeSuperTab === "marriage"
                      ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                      : "bg-slate-900/60 text-slate-300 border border-white/10 hover:bg-slate-800"
                  }`}
                >
                  <Heart size={13} aria-hidden="true" /> {ff.tabs.marriage}
                </button>
                <button
                  onClick={() => setActiveSuperTab("fallsFirst")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    activeSuperTab === "fallsFirst"
                      ? "bg-pink-500 text-white shadow-lg shadow-pink-500/30"
                      : "bg-slate-900/60 text-slate-300 border border-white/10 hover:bg-slate-800"
                  }`}
                >
                  <Smile size={13} aria-hidden="true" /> {ff.tabs.fallsFirst}
                </button>
                <button
                  onClick={() => setActiveSuperTab("lovesMore")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    activeSuperTab === "lovesMore"
                      ? "bg-purple-500 text-white shadow-lg shadow-purple-500/30"
                      : "bg-slate-900/60 text-slate-300 border border-white/10 hover:bg-slate-800"
                  }`}
                >
                  <Award size={13} aria-hidden="true" /> {ff.tabs.lovesMore}
                </button>
                <button
                  onClick={() => setActiveSuperTab("soulmates")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    activeSuperTab === "soulmates"
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                      : "bg-slate-900/60 text-slate-300 border border-white/10 hover:bg-slate-800"
                  }`}
                >
                  <Compass size={13} aria-hidden="true" /> {ff.tabs.soulmates}
                </button>
                {(selectedMode === "roast-ex" || selectedMode === "rate-ex") && (
                  <button
                    onClick={() => setActiveSuperTab("roastEx")}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                      activeSuperTab === "roastEx"
                        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                        : "bg-slate-900/60 text-slate-300 border border-white/10 hover:bg-slate-800"
                    }`}
                  >
                    <Flame size={13} aria-hidden="true" /> {ff.tabs.roastEx}
                  </button>
                )}
                <button
                  onClick={() => setActiveSuperTab("bonus")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    activeSuperTab === "bonus"
                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                      : "bg-slate-900/60 text-slate-300 border border-white/10 hover:bg-slate-800"
                  }`}
                >
                  <Star size={13} aria-hidden="true" /> {ff.tabs.bonus}
                </button>
              </div>

              {/* SUPER FEATURE CONTENT PANELS */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                {/* 1) MARRIAGE TAB */}
                {activeSuperTab === "marriage" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div className="flex items-center gap-2.5">
                        <Heart size={20} className="text-rose-400 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-bold text-white">{ff.marriageComp}</h3>
                          <p className="text-xs text-rose-300">{ff.marriageCompSub}</p>
                        </div>
                      </div>
                      <span className="text-lg font-extrabold text-emerald-400 tabular-nums">
                        {result.marriage.compatibility}%
                      </span>
                    </div>

                    {/* Timeline Box */}
                    <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-200">
                        <Calendar size={14} className="text-rose-400" />
                        {ff.weddingFamilyForecast}:
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {result.marriageText}
                      </p>
                      <p className="text-xs text-slate-300 flex items-center gap-1.5">
                        <Baby size={14} className="text-pink-400" />
                        {result.childrenText}
                      </p>
                    </div>

                    {/* Progress Bars Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><Heart size={12} className="text-rose-400" aria-hidden="true" /> {ff.marriageSuccess}</span>
                          <span className="font-bold text-white">{result.marriage.successScore}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-rose-500 rounded-full" style={{ width: `${result.marriage.successScore}%` }} />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><Users size={12} className="text-pink-400" aria-hidden="true" /> {ff.familyComp}</span>
                          <span className="font-bold text-white">{result.marriage.familyCompatibility}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-pink-500 rounded-full" style={{ width: `${result.marriage.familyCompatibility}%` }} />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><Target size={12} className="text-indigo-400" aria-hidden="true" /> {ff.lifeGoals}</span>
                          <span className="font-bold text-white">{result.marriage.lifeGoalsAlignment}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${result.marriage.lifeGoalsAlignment}%` }} />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><ShieldCheck size={12} className="text-emerald-400" aria-hidden="true" /> {ff.trustLevel}</span>
                          <span className="font-bold text-white">{result.marriage.trustLevel}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${result.marriage.trustLevel}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2) WHO FALLS FIRST TAB */}
                {activeSuperTab === "fallsFirst" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <Smile size={20} className="text-pink-400 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-bold text-white">{ff.whoFallsFirstTitle}</h3>
                          <p className="text-xs text-rose-300">{ff.whoFallsFirstSub}</p>
                        </div>
                      </div>
                      <span className="text-lg font-extrabold text-pink-400">
                        {result.whoFallsFirst.fallsFirstProbability}%
                      </span>
                    </div>

                    {/* Winner Banner */}
                    <div className="bg-pink-500/15 border border-pink-500/30 rounded-2xl p-3.5 flex items-center gap-3">
                      <Flame size={24} className="text-pink-400 flex-shrink-0 animate-bounce" />
                      <p className="text-xs font-semibold text-pink-200 leading-snug">
                        {result.whoFallsFirst.verdict}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.crushIntensity}</span>
                        <div className="text-base font-bold text-pink-300 mt-0.5">{result.whoFallsFirst.crushIntensity}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.thinkingAboutYou}</span>
                        <div className="text-base font-bold text-rose-300 mt-0.5">{result.whoFallsFirst.thinkingAboutYou}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.initiatesContact}</span>
                        <div className="text-base font-bold text-indigo-300 mt-0.5">{result.whoFallsFirst.initiatesContactScore}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.obsessionMeter}</span>
                        <div className="text-base font-bold text-purple-300 mt-0.5">{result.whoFallsFirst.obsessionMeter}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.attachmentSpeed}</span>
                        <div className="text-base font-bold text-emerald-300 mt-0.5">{result.whoFallsFirst.attachmentSpeed}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.interestLevel}</span>
                        <div className="text-base font-bold text-amber-300 mt-0.5">{result.whoFallsFirst.interestLevel}%</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3) WHO LOVES MORE TAB */}
                {activeSuperTab === "lovesMore" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <Award size={20} className="text-purple-400 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-bold text-white">{ff.whoLovesMoreTitle}</h3>
                          <p className="text-xs text-rose-300">{ff.whoLovesMoreSub}</p>
                        </div>
                      </div>
                      <span className="text-lg font-extrabold text-purple-400">
                        {result.whoLovesMore.loveIntensity}%
                      </span>
                    </div>

                    <div className="bg-purple-500/15 border border-purple-500/30 rounded-2xl p-3.5 flex items-center gap-3">
                      <Award size={24} className="text-purple-400 flex-shrink-0" />
                      <p className="text-xs font-semibold text-purple-200 leading-snug">
                        {result.whoLovesMore.verdict}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><Gift size={12} className="text-purple-400" aria-hidden="true" /> {ff.effortScore}</span>
                          <span className="font-bold text-white">{result.whoLovesMore.effortScore}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500 rounded-full" style={{ width: `${result.whoLovesMore.effortScore}%` }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><Heart size={12} className="text-rose-400" aria-hidden="true" /> {ff.careLevel}</span>
                          <span className="font-bold text-white">{result.whoLovesMore.careLevel}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-rose-500 rounded-full" style={{ width: `${result.whoLovesMore.careLevel}%` }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><MessageCircle size={12} className="text-pink-400" aria-hidden="true" /> {ff.affectionScore}</span>
                          <span className="font-bold text-white">{result.whoLovesMore.affectionScore}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-pink-500 rounded-full" style={{ width: `${result.whoLovesMore.affectionScore}%` }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-slate-300">
                          <span className="inline-flex items-center gap-1.5"><Flame size={12} className="text-indigo-400" aria-hidden="true" /> {ff.emotionalInvestment}</span>
                          <span className="font-bold text-white">{result.whoLovesMore.emotionalInvestment}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${result.whoLovesMore.emotionalInvestment}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4) ARE WE SOULMATES TAB */}
                {activeSuperTab === "soulmates" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <Compass size={20} className="text-indigo-400 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-bold text-white">{ff.soulmatesTitle}</h3>
                          <p className="text-xs text-rose-300">{ff.soulmatesSub}</p>
                        </div>
                      </div>
                      <span className="text-lg font-extrabold text-indigo-400">
                        {result.soulmates.soulmateProbability}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.soulConnection}</span>
                        <div className="text-base font-bold text-indigo-300 mt-0.5">{result.soulmates.soulConnection}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.personalityHarmony}</span>
                        <div className="text-base font-bold text-purple-300 mt-0.5">{result.soulmates.personalityHarmony}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.heartSync}</span>
                        <div className="text-base font-bold text-pink-300 mt-0.5">{result.soulmates.heartSyncScore}%</div>
                      </div>
                      <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.destinyMatch}</span>
                        <div className="text-base font-bold text-rose-300 mt-0.5">{result.soulmates.destinyMatch}%</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5) EX AUDIT TAB */}
                {activeSuperTab === "roastEx" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <Flame size={20} className="text-orange-400 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-bold text-white">{ff.exAuditTitle}</h3>
                          <p className="text-xs text-rose-300">{ff.exAuditSub}</p>
                        </div>
                      </div>
                      {result.rateEx && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          {result.rateEx.shouldYouTextThem}
                        </span>
                      )}
                    </div>

                    {result.roastEx && (
                      <div className="bg-orange-500/15 border border-orange-500/30 rounded-2xl p-3.5 space-y-1">
                        <span className="text-[10px] font-bold uppercase text-orange-300 tracking-wider inline-flex items-center gap-1">
                          <Flame size={11} aria-hidden="true" /> {ff.savageRoastVerdict}:
                        </span>
                        <p className="text-xs font-medium text-orange-100 italic leading-relaxed">
                          &ldquo;{result.roastEx.aiRoastText}&rdquo;
                        </p>
                      </div>
                    )}

                    {result.roastEx && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.savageLevel}</span>
                          <div className="text-base font-bold text-orange-400 mt-0.5">{result.roastEx.savageLevel}%</div>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.toxicityMeter}</span>
                          <div className="text-base font-bold text-red-400 mt-0.5">{result.roastEx.toxicity}%</div>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.clownMeter}</span>
                          <div className="text-base font-bold text-amber-300 mt-0.5">{result.roastEx.clownMeter}%</div>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 text-center">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">{ff.walkingRedFlag}</span>
                          <div className="text-base font-bold text-rose-400 mt-0.5">{result.roastEx.walkingRedFlag}%</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 6) BONUS CARDS TAB */}
                {activeSuperTab === "bonus" && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <Star size={20} className="text-emerald-400 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="text-sm font-bold text-white">{ff.bonusCardsTitle}</h3>
                          <p className="text-xs text-rose-300">{ff.bonusCardsSub}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                      <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                        <div className="text-xs font-semibold text-zinc-300 inline-flex items-center gap-1.5"><Star size={12} className="text-emerald-400 shrink-0" aria-hidden="true" /> {ff.luckyCouple}</div>
                        <div className="text-lg font-bold text-emerald-400 mt-1 tabular-nums">{result.bonusMetrics.luckyCoupleScore}%</div>
                      </div>
                      <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                        <div className="text-xs font-semibold text-zinc-300 inline-flex items-center gap-1.5"><Flame size={12} className="text-orange-400 shrink-0" aria-hidden="true" /> {ff.chemistryLevel}</div>
                        <div className="text-lg font-bold text-orange-400 mt-1 tabular-nums">{result.bonusMetrics.chemistryLevel}%</div>
                      </div>
                      <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                        <div className="text-xs font-semibold text-zinc-300 inline-flex items-center gap-1.5"><Smile size={12} className="text-pink-400 shrink-0" aria-hidden="true" /> {ff.happiness}</div>
                        <div className="text-lg font-bold text-pink-400 mt-1 tabular-nums">{result.bonusMetrics.happinessPotential}%</div>
                      </div>
                      <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                        <div className="text-xs font-semibold text-zinc-300 inline-flex items-center gap-1.5"><Zap size={12} className="text-rose-400 shrink-0" aria-hidden="true" /> {ff.attraction}</div>
                        <div className="text-lg font-bold text-rose-400 mt-1 tabular-nums">{result.bonusMetrics.attractionStrength}%</div>
                      </div>
                      <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                        <div className="text-xs font-semibold text-zinc-300 inline-flex items-center gap-1.5"><MessageCircle size={12} className="text-cyan-400 shrink-0" aria-hidden="true" /> {ff.conversationVibe}</div>
                        <div className="text-lg font-bold text-cyan-400 mt-1 tabular-nums">{result.bonusMetrics.conversationVibe}%</div>
                      </div>
                      <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                        <div className="text-xs font-semibold text-zinc-300 inline-flex items-center gap-1.5"><Rocket size={12} className="text-zinc-200 shrink-0" aria-hidden="true" /> {ff.futureTogether}</div>
                        <div className="text-lg font-bold text-zinc-100 mt-1 tabular-nums">{result.bonusMetrics.futureTogetherScore}%</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RADAR CHART VISUALIZATION */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                  <Zap size={14} strokeWidth={1.75} className="shrink-0" /> {ff.synergyRadar}
                </span>
                <span className="text-[11px] text-slate-400">{ff.sixDimensions}</span>
              </div>
              <SvgRadarChart data={result.radarData} ariaLabel={ff.synergyRadar} />
            </div>

            {/* AI SUMMARY ACCORDION */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
                <Wand2 size={18} strokeWidth={1.75} className="shrink-0 text-rose-400" />
                <h3 className="text-sm font-bold text-white">{ff.aiDeepInsights}</h3>
              </div>

              <div className="space-y-3 text-xs">
                <p className="text-slate-300 leading-relaxed bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                  {result.aiSummary.overview}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Green Flags */}
                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-2">
                    <span className="font-bold text-emerald-300 flex items-center gap-1.5 text-xs">
                      <CheckCircle2 size={14} strokeWidth={1.75} className="shrink-0" /> {ff.greenFlagsTitle}
                    </span>
                    <ul className="space-y-1.5 text-slate-300">
                      {result.aiSummary.greenFlags.map((gf, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 font-bold">•</span> {gf}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Red Flags / Watchouts */}
                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-2">
                    <span className="font-bold text-rose-300 flex items-center gap-1.5 text-xs">
                      <AlertTriangle size={14} strokeWidth={1.75} className="shrink-0" /> {ff.redFlagsTitle}
                    </span>
                    <ul className="space-y-1.5 text-slate-300">
                      {result.aiSummary.redFlags.map((rf, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-rose-400 font-bold">•</span> {rf}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Relationship Advice & Future */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-1">
                  <span className="font-bold text-zinc-200 text-xs inline-flex items-center gap-1.5">
                    <Lightbulb size={13} strokeWidth={1.75} className="shrink-0 text-amber-400" aria-hidden="true" /> {ff.relationshipAdvice}:
                  </span>
                  <p className="text-zinc-300">{result.aiSummary.advice}</p>
                </div>
              </div>
            </div>

            {/* RE-CALCULATE CTA */}
            <div className="text-center pt-2">
              <button
                onClick={() => setResult(null)}
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-2xl text-xs inline-flex items-center gap-2 border border-white/15 transition-all"
              >
                <RotateCcw size={16} /> {ff.recalculateTryAnother}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* QUIZ MODAL */}
      {isQuizOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-5 text-white relative animate-fadeIn">
            <button
              onClick={() => setIsQuizOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
              aria-label={c.close}
            >
              <X size={20} />
            </button>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">
                {formatMessage(ff.questionOf, {
                  curr: quizStep + 1,
                  total: ff.quizQuestions.length,
                })}
              </span>
              <h3 className="text-base font-bold text-white">
                {ff.quizQuestions[quizStep].question}
              </h3>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-500 transition-all duration-300"
                style={{ width: `${((quizStep + 1) / ff.quizQuestions.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2">
              {ff.quizQuestions[quizStep].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const updated = {
                      ...quizAnswers,
                      [ff.quizQuestions[quizStep].id]: opt.value,
                    };
                    setQuizAnswers(updated);
                    if (quizStep < ff.quizQuestions.length - 1) {
                      setQuizStep(quizStep + 1);
                    } else {
                      setIsQuizOpen(false);
                      handleCalculate(updated);
                    }
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/50 text-xs font-semibold transition-all flex items-center justify-between"
                >
                  <span>{opt.label}</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* HISTORY DRAWER / MODAL */}
      {historyOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full max-h-[80vh] flex flex-col p-6 text-white relative">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock size={16} className="text-rose-400" /> {ff.previousAnalyses} ({history.length})
              </h3>
              <button onClick={() => setHistoryOpen(false)} className="text-slate-400 hover:text-white" aria-label={c.close}>
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-2.5 scrollbar-thin">
              {history.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8">
                  {ff.noPreviousAnalyses}
                </p>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setResult(
                        calculateLoveLife(
                          item.name1,
                          item.name2,
                          item.featureMode,
                          undefined,
                          undefined,
                          undefined,
                          language
                        )
                      );
                      setSelectedMode(item.featureMode);
                      setName1(item.name1);
                      setName2(item.name2);
                      setHistoryOpen(false);
                      animateScore(item.score);
                    }}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="text-xs font-bold text-white">
                        {item.name1} &amp; {item.name2 || ll.partner2Fallback}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString()} • {item.featureMode}
                      </div>
                    </div>
                    <span className="text-sm font-extrabold text-rose-400">{item.score}%</span>
                  </div>
                ))
              )}
            </div>

            {history.length > 0 && (
              <div className="pt-3 border-t border-white/10 text-right">
                <button
                  onClick={() => setHistory([])}
                  className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1 ml-auto"
                >
                  <Trash2 size={12} /> {ll.clearHistory}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SHARE MODAL */}
      {shareOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-sm w-full p-6 text-white text-center space-y-4 relative">
            <button onClick={() => setShareOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white" aria-label={c.close}>
              <X size={18} />
            </button>
            <Share2 size={32} className="mx-auto text-rose-400" />
            <h3 className="text-base font-bold">{ff.shareModalTitle}</h3>
            <p className="text-xs text-slate-300">
              {ff.shareModalDesc}
            </p>
            <button
              onClick={() => {
                handleCopySummary();
                setShareOpen(false);
              }}
              className="w-full bg-rose-500 hover:bg-rose-600 font-bold py-3 rounded-2xl text-xs transition-colors"
            >
              {ff.copyReport}
            </button>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
