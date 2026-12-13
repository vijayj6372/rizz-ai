"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  ClipboardCheck,
  Clock,
  Coffee,
  Compass,
  Dice5,
  Expand,
  Flame,
  Heart,
  MessageCircle,
  Minimize,
  Moon,
  Music,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Target,
  Timer,
  User,
  Users,
  X,
} from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";
import { formatMessage } from "@/lib/i18n";
import { localizeGameModule, type GameModule, type QuestionItem } from "@/data/coupleGamesData";

const STORAGE_KEY = "rizz-couple-game-favorites";
const deckTranslationCache = new Map<string, QuestionItem[]>();

function readFavorites(slug: string): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Record<string, string[]>;
    return saved[slug] || [];
  } catch {
    return [];
  }
}

function saveFavorites(slug: string, ids: string[]) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Record<string, string[]>;
    all[slug] = ids;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
}

const categoryStyle: Record<string, { color: string; bg: string }> = {
  classics:     { color: "#f66668", bg: "#fff0f2" },
  conversation: { color: "#4f6df5", bg: "#eef2ff" },
  fun:          { color: "#f59e0b", bg: "#fffbeb" },
  romance:      { color: "#e8455c", bg: "#fff0f3" },
  lifestyle:    { color: "#10b981", bg: "#ecfdf5" },
};

const DICE_ACTION_ICONS = [Heart, Music, MessageCircle, Users, Compass, Heart] as const;
const DICE_SPOT_ICONS = [Coffee, Flame, Compass, Heart, Moon, Music] as const;
const DICE_DURATION_ICONS = [Timer, Timer, Clock, Flame, Users, Heart] as const;

export default function CoupleGamePlayer({ game }: { game: GameModule }) {
  const { language, messages, localizeHref } = useLanguage();
  const cg = messages.coupleGames;
  const p = cg.player;
  const c = messages.common;
  const localizedGame = useMemo(
    () => localizeGameModule(game, language, messages),
    [game, language, messages]
  );

  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<"a" | "b" | null>(null);
  const [mode, setMode] = useState<"truth" | "dare">("truth");
  const [tfGuess, setTfGuess] = useState<boolean | null>(null);
  const [partnerPick, setPartnerPick] = useState<"p1" | "p2" | null>(null);
  const [timerLeft, setTimerLeft] = useState<number>(5);
  const [timerRunning, setTimerRunning] = useState(false);
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [diceRolling, setDiceRolling] = useState(false);
  const [diceResult, setDiceResult] = useState([0, 0, 0]);
  const [madLibInputs, setMadLibInputs] = useState({
    adjective: "",
    place: "",
    food: "",
    verb: "",
    petName: "",
  });
  const [madLibDone, setMadLibDone] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [translatedQuestions, setTranslatedQuestions] = useState<QuestionItem[] | null>(null);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    if (language === "en") {
      setTranslatedQuestions(null);
      return;
    }

    const cacheKey = `rizz_tr_deck_v1:${language}:${game.slug}`;
    const memCached = deckTranslationCache.get(cacheKey);
    if (memCached && memCached.length === game.questions.length) {
      setTranslatedQuestions(memCached);
      return;
    }

    try {
      const stored = window.localStorage.getItem(cacheKey);
      if (stored) {
        const parsed = JSON.parse(stored) as QuestionItem[];
        if (Array.isArray(parsed) && parsed.length === game.questions.length) {
          deckTranslationCache.set(cacheKey, parsed);
          setTranslatedQuestions(parsed);
          return;
        }
      }
    } catch {
      // Ignore invalid localStorage cache
    }

    let cancelled = false;
    setTranslatedQuestions(null);

    const translateDeck = async () => {
      // Flatten translatable fields for a window around the current card first
      const working = game.questions.map((q) => ({ ...q }));
      const total = working.length;
      const order: number[] = [];
      for (let offset = 0; offset < total; offset++) {
        order.push((index + offset) % total);
      }

      const CHUNK = 15;
      for (let start = 0; start < order.length; start += CHUNK) {
        if (cancelled) break;
        const sliceIndices = order.slice(start, start + CHUNK);
        const slots: Array<{ qIdx: number; field: "text" | "truth" | "dare" | "optionA" | "optionB" | "explanation" }> = [];
        const rawStrings: string[] = [];

        for (const qIdx of sliceIndices) {
          const q = working[qIdx];
          if (q.text) {
            slots.push({ qIdx, field: "text" });
            rawStrings.push(q.text);
          }
          if (q.truth) {
            slots.push({ qIdx, field: "truth" });
            rawStrings.push(q.truth);
          }
          if (q.dare) {
            slots.push({ qIdx, field: "dare" });
            rawStrings.push(q.dare);
          }
          if (q.optionA) {
            slots.push({ qIdx, field: "optionA" });
            rawStrings.push(q.optionA);
          }
          if (q.optionB) {
            slots.push({ qIdx, field: "optionB" });
            rawStrings.push(q.optionB);
          }
          if (q.explanation) {
            slots.push({ qIdx, field: "explanation" });
            rawStrings.push(q.explanation);
          }
        }

        if (rawStrings.length === 0) continue;

        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ targetLanguage: language, items: rawStrings.slice(0, 80) }),
          });
          if (!res.ok || cancelled) break;
          const data = (await res.json()) as { translations?: string[] };
          const translations = data.translations ?? [];
          translations.forEach((tr, pos) => {
            const slot = slots[pos];
            if (slot && tr) {
              working[slot.qIdx][slot.field] = tr;
            }
          });
          if (!cancelled) {
            const snapshot = working.map((q) => ({ ...q }));
            deckTranslationCache.set(cacheKey, snapshot);
            setTranslatedQuestions(snapshot);
          }
        } catch {
          break;
        }
      }

      if (!cancelled) {
        try {
          window.localStorage.setItem(cacheKey, JSON.stringify(working));
        } catch {
          // Ignore quota errors
        }
      }
    };

    void translateDeck();
    return () => {
      cancelled = true;
    };
  }, [language, game.slug, game.questions]);

  const questions =
    language === "en" ? game.questions : translatedQuestions ?? game.questions;
  const question = questions[index % questions.length];
  const progress = ((index + 1) / questions.length) * 100;
  const isFavorite = favorites.includes(question.id);
  const styleMeta = categoryStyle[game.category] ?? categoryStyle.fun;

  useEffect(() => {
    setFavorites(readFavorites(game.slug));
  }, [game.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight" || e.key === " ") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key.toLowerCase() === "f") toggleFavorite();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    if (timerLeft <= 0) {
      setTimerRunning(false);
      showToast(p.timesUp);
      return;
    }
    const id = window.setTimeout(() => setTimerLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, timerLeft, p.timesUp]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  }

  function advance(newIndex: number) {
    setAnimKey((k) => k + 1);
    setIndex(newIndex);
    setChoice(null);
    setTfGuess(null);
    setPartnerPick(null);
    setTimerRunning(false);
    setTimerLeft(5);
  }

  function next() {
    advance((index + 1) % questions.length);
  }
  function prev() {
    advance((index - 1 + questions.length) % questions.length);
  }

  function shuffle() {
    const r = Math.floor(Math.random() * questions.length);
    advance(r);
    showToast(p.toastShuffled);
  }

  function restart() {
    advance(0);
    showToast(p.toastRestarted);
  }

  function spinWheel() {
    if (wheelSpinning) return;
    setWheelSpinning(true);
    const targetIdx = Math.floor(Math.random() * questions.length);
    setWheelRotation((prevRot) => prevRot + 1080 + Math.floor(Math.random() * 360));
    setTimeout(() => {
      setWheelSpinning(false);
      advance(targetIdx);
      showToast(`${p.toastLanded} ${localizedGame.title}`);
    }, 900);
  }

  function rollDice() {
    if (diceRolling) return;
    setDiceRolling(true);
    setTimeout(() => {
      setDiceResult([
        Math.floor(Math.random() * p.diceActions.length),
        Math.floor(Math.random() * p.diceSpots.length),
        Math.floor(Math.random() * p.diceDurations.length),
      ]);
      setDiceRolling(false);
    }, 550);
  }

  function toggleFavorite() {
    const nextFavs = isFavorite
      ? favorites.filter((id) => id !== question.id)
      : [...favorites, question.id];
    saveFavorites(game.slug, nextFavs);
    setFavorites(nextFavs);
    showToast(isFavorite ? p.toastUnsaved : p.toastSaved);
  }

  const activeText = useMemo(() => {
    if (game.mechanic === "truth-or-dare") {
      return mode === "truth"
        ? question.truth || question.text
        : question.dare || question.text;
    }
    return question.text;
  }, [game.mechanic, mode, question]);

  async function copyQuestion() {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      showToast(p.toastCopied);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({ title: localizedGame.title, text: activeText, url: window.location.href });
    } else {
      await copyQuestion();
    }
  }

  async function toggleFullscreen() {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  }

  const questionLabel = useMemo(() => {
    if (game.mechanic === "truth-or-dare") return mode === "truth" ? p.truth : p.dare;
    if (game.mechanic === "two-choice") return p.pickOne;
    if (game.mechanic === "true-false") return p.trueOrFalse;
    if (game.mechanic === "timer") return p.fiveSecondRule;
    if (game.mechanic === "partner-pick") return p.whoIsMoreLikely;
    if (game.mechanic === "wheel") return p.wheelSpin;
    if (game.mechanic === "dice") return p.loveDice;
    if (game.mechanic === "mad-libs") return p.loveMadLibs;
    return p.promptLabel;
  }, [game.mechanic, mode, p]);

  const isTod = game.mechanic === "truth-or-dare";
  const isChoice = game.mechanic === "two-choice" && question.optionA && question.optionB;

  const DiceActionIcon = DICE_ACTION_ICONS[diceResult[0] % DICE_ACTION_ICONS.length];
  const DiceSpotIcon = DICE_SPOT_ICONS[diceResult[1] % DICE_SPOT_ICONS.length];
  const DiceDurIcon = DICE_DURATION_ICONS[diceResult[2] % DICE_DURATION_ICONS.length];

  return (
    <main
      className="lovely-player"
      onTouchStart={(e) => {
        startX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dist = (e.changedTouches[0]?.clientX ?? 0) - startX.current;
        if (Math.abs(dist) > 55) dist < 0 ? next() : prev();
        startX.current = null;
      }}
    >
      {/* ── HEADER ── */}
      <header className="lp-header">
        <Link href={localizeHref("/couple-games")} className="lp-back" aria-label={p.allGames}>
          <ArrowLeft size={18} />
          <span>{p.allGames}</span>
        </Link>

        <div className="lp-title-wrap">
          <span className="lp-game-name">{localizedGame.title}</span>
        </div>

        <div className="lp-header-actions">
          <LanguageSelector compact />
          <button
            className={`lp-icon-btn ${isFavorite ? "is-saved" : ""}`}
            onClick={toggleFavorite}
            aria-label={isFavorite ? c.saved : c.save}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <button className="lp-icon-btn" onClick={toggleFullscreen} aria-label="Fullscreen">
            {isFullscreen ? <Minimize size={18} /> : <Expand size={18} />}
          </button>
        </div>
      </header>

      {/* ── PROGRESS ── */}
      <div className="lp-progress-wrap">
        <div className="lp-progress-labels">
          <span>
            {formatMessage(p.questionProgress, {
              current: index + 1,
              total: questions.length,
            })}
          </span>
          <span style={{ color: styleMeta.color }}>{localizedGame.title}</span>
        </div>
        <div
          className="lp-progress-track"
          role="progressbar"
          aria-valuenow={index + 1}
          aria-valuemax={questions.length}
        >
          <div
            className="lp-progress-fill"
            style={{ width: `${Math.min(progress, 100)}%`, background: styleMeta.color }}
          />
        </div>
      </div>

      {/* ── STAGE ── */}
      <div className="lp-stage">
        {isTod && (
          <div className="lp-tod-tabs" role="tablist" aria-label={localizedGame.title}>
            {(["truth", "dare"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                className={`lp-tod-tab ${mode === m ? "active" : ""}`}
                onClick={() => setMode(m)}
                data-mode={m}
              >
                {m === "truth" ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Flame size={14} aria-hidden="true" /> {p.truth}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <Target size={14} aria-hidden="true" /> {p.dare}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Main Card */}
        <div
          key={animKey}
          className={`lp-card ${isTod ? `lp-card--${mode}` : ""}`}
          style={!isTod ? { borderTop: `4px solid ${styleMeta.color}` } : undefined}
          aria-live="polite"
        >
          <div className="lp-card-top">
            <span
              className="lp-eyebrow"
              style={{ color: isTod ? "rgba(255,255,255,0.85)" : styleMeta.color }}
            >
              <SlidersHorizontal size={14} strokeWidth={1.75} className="shrink-0" />
              {questionLabel}
            </span>
          </div>

          {/* ── SPECIAL MECHANIC: DICE ── */}
          {game.mechanic === "dice" ? (
            <div className="w-full flex flex-col items-center gap-5">
              <div className="grid grid-cols-3 gap-3 w-full max-w-md">
                {[
                  {
                    title: p.diceAction,
                    Icon: DiceActionIcon,
                    label: p.diceActions[diceResult[0] % p.diceActions.length],
                  },
                  {
                    title: p.diceWhere,
                    Icon: DiceSpotIcon,
                    label: p.diceSpots[diceResult[1] % p.diceSpots.length],
                  },
                  {
                    title: p.diceHowLong,
                    Icon: DiceDurIcon,
                    label: p.diceDurations[diceResult[2] % p.diceDurations.length],
                  },
                ].map((d) => (
                  <div
                    key={d.title}
                    className={`rounded-2xl border-2 border-[#e3d8c9] bg-[#f7f2eb] p-4 flex flex-col items-center justify-center gap-1.5 transition-transform ${
                      diceRolling ? "animate-bounce" : ""
                    }`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#6b5f57]">
                      {d.title}
                    </span>
                    <d.Icon size={24} className="text-[#f66668]" aria-hidden="true" />
                    <span className="text-sm font-bold text-[#1a1414]">{d.label}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={rollDice}
                className="lp-toolbar-btn lp-toolbar-btn--primary"
                disabled={diceRolling}
              >
                <Dice5 size={16} />
                {diceRolling ? p.rolling : p.rollLoveDice}
              </button>
            </div>
          ) : game.mechanic === "wheel" ? (
            /* ── SPECIAL MECHANIC: WHEEL ── */
            <div className="w-full flex flex-col items-center gap-4">
              <div
                className="w-28 h-28 rounded-full border-4 border-[#f66668] bg-[#fff0f2] flex items-center justify-center text-[#f66668] shadow-md transition-transform duration-700 ease-out"
                style={{ transform: `rotate(${wheelRotation}deg)` }}
              >
                <Compass size={44} aria-hidden="true" />
              </div>
              <p className="lp-prompt">{activeText}</p>
              <button
                onClick={spinWheel}
                className="lp-toolbar-btn lp-toolbar-btn--primary"
                disabled={wheelSpinning}
              >
                <RotateCcw size={16} strokeWidth={1.75} className="shrink-0" />
                {wheelSpinning ? p.spinning : p.spinTheWheel}
              </button>
            </div>
          ) : game.mechanic === "mad-libs" ? (
            /* ── SPECIAL MECHANIC: MAD LIBS ── */
            <div className="w-full max-w-md flex flex-col gap-3 text-left">
              {!madLibDone ? (
                <>
                  <p className="lp-prompt text-center mb-2">{p.fillBlanks}</p>
                  {(
                    [
                      ["adjective", p.madLibFields.adjective],
                      ["place", p.madLibFields.place],
                      ["food", p.madLibFields.food],
                      ["verb", p.madLibFields.verb],
                      ["petName", p.madLibFields.petName],
                    ] as const
                  ).map(([field, placeholder]) => (
                    <input
                      key={field}
                      type="text"
                      placeholder={placeholder}
                      value={madLibInputs[field]}
                      onChange={(e) =>
                        setMadLibInputs((prev) => ({ ...prev, [field]: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-[#e3d8c9] bg-[#f7f2eb] text-[#1a1414] text-sm font-medium focus:outline-none focus:border-[#f66668]"
                    />
                  ))}
                  <button
                    onClick={() => setMadLibDone(true)}
                    className="lp-toolbar-btn lp-toolbar-btn--primary justify-center mt-2"
                  >
                    <Heart size={15} aria-hidden="true" /> {p.revealLoveStory}
                  </button>
                </>
              ) : (
                <div className="text-center space-y-4">
                  <p className="lp-prompt">
                    {p.madLibStoryParts[0]}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.adjective || p.madLibDefaults.adjective}
                    </span>
                    {p.madLibStoryParts[1]}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.place || p.madLibDefaults.place}
                    </span>
                    {p.madLibStoryParts[2]}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.food || p.madLibDefaults.food}
                    </span>
                    {p.madLibStoryParts[3]}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.verb || p.madLibDefaults.verb}
                    </span>
                    {p.madLibStoryParts[4]}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.petName || p.madLibDefaults.petName}
                    </span>
                    {p.madLibStoryParts[5] ?? ""}
                  </p>
                  <button
                    onClick={() => setMadLibDone(false)}
                    className="lp-toolbar-btn"
                  >
                    {p.writeAnotherStory}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* ── STANDARD PROMPT + MECHANIC CONTROLS ── */
            <>
              <p className={`lp-prompt ${isTod ? "lp-prompt--light" : ""}`}>
                {activeText}
              </p>

              {/* 5-Second Rule Timer */}
              {game.mechanic === "timer" && (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-[#f66668] bg-[#fff0f2] flex items-center justify-center text-2xl font-extrabold text-[#f66668]">
                    {timerLeft}s
                  </div>
                  <button
                    onClick={() => {
                      setTimerLeft(5);
                      setTimerRunning(true);
                    }}
                    className="lp-action-btn"
                  >
                    {timerRunning ? <Timer size={14} /> : <Play size={14} />}
                    {timerRunning ? p.countingDown : p.startTimer}
                  </button>
                </div>
              )}

              {/* True or False */}
              {game.mechanic === "true-false" && (
                <div className="w-full max-w-md space-y-3">
                  <div className="lp-choices">
                    {[true, false].map((val) => {
                      const picked = tfGuess === val;
                      const isCorrect = question.answer === val;
                      let style: React.CSSProperties | undefined;
                      if (tfGuess !== null) {
                        if (isCorrect) {
                          style = { borderColor: "#10b981", background: "#ecfdf5", color: "#065f46" };
                        } else if (picked) {
                          style = { borderColor: "#ef4444", background: "#fef2f2", color: "#991b1b" };
                        }
                      }
                      return (
                        <button
                          key={String(val)}
                          className={`lp-choice-btn ${picked ? "selected" : ""}`}
                          onClick={() => setTfGuess(val)}
                          style={style}
                        >
                          <span className="lp-choice-label">{val ? p.trueChar : p.falseChar}</span>
                          <span>{val ? p.trueLabel : p.falseLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                  {tfGuess !== null && question.explanation && (
                    <p className="text-sm text-[#4f453f] bg-[#f7f2eb] rounded-xl p-3 border border-[#e3d8c9]">
                      {tfGuess === question.answer ? (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700 mr-1">
                          <Check size={14} aria-hidden="true" /> {p.correct}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-bold text-rose-700 mr-1">
                          <X size={14} aria-hidden="true" /> {p.notQuite}
                        </span>
                      )}
                      {question.explanation}
                    </p>
                  )}
                </div>
              )}

              {/* Partner Pick */}
              {game.mechanic === "partner-pick" && (
                <div className="lp-choices">
                  {(
                    [
                      { id: "p1", label: p.partner1 },
                      { id: "p2", label: p.partner2 },
                    ] as const
                  ).map((partner) => (
                    <button
                      key={partner.id}
                      className={`lp-choice-btn ${partnerPick === partner.id ? "selected" : ""}`}
                      onClick={() => setPartnerPick(partner.id)}
                      style={
                        partnerPick === partner.id
                          ? { borderColor: styleMeta.color, background: styleMeta.bg, color: styleMeta.color }
                          : undefined
                      }
                    >
                      <span className="inline-flex items-center gap-2">
                        <User size={15} aria-hidden="true" />
                        {partner.label}
                      </span>
                      {partnerPick === partner.id && <Check size={16} className="lp-choice-check" />}
                    </button>
                  ))}
                </div>
              )}

              {/* A/B Two-Choice */}
              {isChoice && (
                <div className="lp-choices">
                  {(
                    [
                      { id: "a" as const, text: question.optionA! },
                      { id: "b" as const, text: question.optionB! },
                    ]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      className={`lp-choice-btn ${choice === opt.id ? "selected" : ""}`}
                      onClick={() => setChoice(opt.id)}
                      style={
                        choice === opt.id
                          ? { borderColor: styleMeta.color, background: styleMeta.bg, color: styleMeta.color }
                          : undefined
                      }
                    >
                      <span className="lp-choice-label">{opt.id.toUpperCase()}</span>
                      <span>{opt.text}</span>
                      {choice === opt.id && <Check size={16} className="lp-choice-check" />}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Quick actions */}
          <div className="lp-card-actions">
            <button className="lp-action-btn" onClick={copyQuestion} aria-label={c.copy}>
              {copied ? <ClipboardCheck size={15} /> : <Clipboard size={15} />}
              {copied ? c.copied : c.copy}
            </button>
            <button className="lp-action-btn" onClick={share} aria-label={c.share}>
              <MessageCircle size={15} />
              {c.share}
            </button>
            <button
              className="lp-action-btn"
              onClick={toggleFavorite}
              aria-label={isFavorite ? c.saved : c.save}
            >
              <Heart size={15} fill={isFavorite ? "currentColor" : "none"} />
              {isFavorite ? c.saved : c.save}
            </button>
          </div>
        </div>
      </div>

      {/* ── TOOLBAR ── */}
      <div className="lp-toolbar">
        <button
          className="lp-toolbar-btn"
          onClick={prev}
          disabled={index === 0}
          aria-label={p.previous}
        >
          <ChevronLeft size={16} />
          {p.previous}
        </button>

        <button
          className="lp-toolbar-btn lp-toolbar-btn--primary"
          onClick={next}
          aria-label={p.nextQuestion}
        >
          {p.nextQuestion}
          <ChevronRight size={16} />
        </button>

        <button className="lp-toolbar-btn" onClick={shuffle} aria-label={p.shuffle}>
          <Shuffle size={15} />
          {p.shuffle}
        </button>

        <button className="lp-toolbar-btn" onClick={restart} aria-label={p.restart}>
          <RotateCcw size={14} />
          {p.restart}
        </button>
      </div>

      <p className="lp-hint">{p.hint}</p>

      {toast && (
        <div className="lp-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </main>
  );
}
