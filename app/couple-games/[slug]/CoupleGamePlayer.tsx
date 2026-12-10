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
import type { GameModule } from "@/data/coupleGamesData";

const STORAGE_KEY = "rizz-couple-game-favorites";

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

const categoryMeta: Record<string, { color: string; bg: string; label: string }> = {
  classics:     { color: "#f66668", bg: "#fff0f2", label: "Classic Party Games" },
  conversation: { color: "#4f6df5", bg: "#eef2ff", label: "Conversation & Connection" },
  fun:          { color: "#f59e0b", bg: "#fffbeb", label: "Fun & Lighthearted" },
  romance:      { color: "#e8455c", bg: "#fff0f3", label: "Romance & Intimacy" },
  lifestyle:    { color: "#10b981", bg: "#ecfdf5", label: "Lifestyle & Growth" },
};

const DICE_ACTIONS = [
  { Icon: Heart, label: "Kiss" },
  { Icon: Users, label: "Long Hug" },
  { Icon: Heart, label: "Massage" },
  { Icon: MessageCircle, label: "Sweet Compliment" },
  { Icon: Music, label: "Slow Dance" },
  { Icon: Compass, label: "Eye Contact (30s)" },
];
const DICE_SPOTS = [
  { Icon: Coffee, label: "On the Couch" },
  { Icon: Flame, label: "In the Kitchen" },
  { Icon: Moon, label: "Under the Stars" },
  { Icon: Heart, label: "In Bed" },
  { Icon: Music, label: "While Music Plays" },
  { Icon: Compass, label: "Anywhere Right Now" },
];
const DICE_DURATION = [
  { Icon: Timer, label: "15 Seconds" },
  { Icon: Timer, label: "30 Seconds" },
  { Icon: Clock, label: "1 Minute" },
  { Icon: Flame, label: "2 Minutes" },
  { Icon: Users, label: "Until One Laughs" },
  { Icon: Heart, label: "No Rush" },
];

export default function CoupleGamePlayer({ game }: { game: GameModule }) {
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
  const startX = useRef<number | null>(null);

  const questions = game.questions;
  const question = questions[index % questions.length];
  const progress = ((index + 1) / questions.length) * 100;
  const isFavorite = favorites.includes(question.id);
  const meta = categoryMeta[game.category] ?? categoryMeta.fun;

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
      showToast("Time's up!");
      return;
    }
    const id = window.setTimeout(() => setTimerLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, timerLeft]);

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
    showToast("Shuffled!");
  }

  function restart() {
    advance(0);
    showToast("Restarted from the top");
  }

  function spinWheel() {
    if (wheelSpinning) return;
    setWheelSpinning(true);
    const targetIdx = Math.floor(Math.random() * questions.length);
    setWheelRotation((prevRot) => prevRot + 1080 + Math.floor(Math.random() * 360));
    setTimeout(() => {
      setWheelSpinning(false);
      advance(targetIdx);
      showToast("Landed on a new challenge!");
    }, 900);
  }

  function rollDice() {
    if (diceRolling) return;
    setDiceRolling(true);
    setTimeout(() => {
      setDiceResult([
        Math.floor(Math.random() * DICE_ACTIONS.length),
        Math.floor(Math.random() * DICE_SPOTS.length),
        Math.floor(Math.random() * DICE_DURATION.length),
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
    showToast(isFavorite ? "Removed from saved" : "Saved to favourites");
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
      showToast("Question copied!");
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({ title: game.title, text: activeText, url: window.location.href });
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
    if (game.mechanic === "truth-or-dare") return mode === "truth" ? "Truth" : "Dare";
    if (game.mechanic === "two-choice") return "Pick One";
    if (game.mechanic === "true-false") return "True or False";
    if (game.mechanic === "timer") return "5-Second Rule";
    if (game.mechanic === "partner-pick") return "Who Is More Likely?";
    if (game.mechanic === "wheel") return "Wheel Spin";
    if (game.mechanic === "dice") return "Love Dice";
    if (game.mechanic === "mad-libs") return "Love Mad Libs";
    return "Prompt";
  }, [game.mechanic, mode]);

  const isTod = game.mechanic === "truth-or-dare";
  const isChoice = game.mechanic === "two-choice" && question.optionA && question.optionB;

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
        <Link href="/couple-games" className="lp-back" aria-label="All games">
          <ArrowLeft size={18} />
          <span>All Games</span>
        </Link>

        <div className="lp-title-wrap">
          <span className="lp-emoji" aria-hidden="true">{game.emoji}</span>
          <span className="lp-game-name">{game.title}</span>
        </div>

        <div className="lp-header-actions">
          <button
            className={`lp-icon-btn ${isFavorite ? "is-saved" : ""}`}
            onClick={toggleFavorite}
            aria-label={isFavorite ? "Remove from favourites" : "Save to favourites"}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <button className="lp-icon-btn" onClick={toggleFullscreen} aria-label="Toggle fullscreen">
            {isFullscreen ? <Minimize size={18} /> : <Expand size={18} />}
          </button>
        </div>
      </header>

      {/* ── PROGRESS ── */}
      <div className="lp-progress-wrap">
        <div className="lp-progress-labels">
          <span>Question {index + 1} of {questions.length}</span>
          <span style={{ color: meta.color }}>{game.emoji} {game.title}</span>
        </div>
        <div
          className="lp-progress-track"
          role="progressbar"
          aria-valuenow={index + 1}
          aria-valuemax={questions.length}
        >
          <div
            className="lp-progress-fill"
            style={{ width: `${Math.min(progress, 100)}%`, background: meta.color }}
          />
        </div>
      </div>

      {/* ── STAGE ── */}
      <div className="lp-stage">
        {isTod && (
          <div className="lp-tod-tabs" role="tablist" aria-label="Truth or Dare">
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
                    <Flame size={14} aria-hidden="true" /> Truth
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <Target size={14} aria-hidden="true" /> Dare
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
          style={!isTod ? { borderTop: `4px solid ${meta.color}` } : undefined}
          aria-live="polite"
        >
          <div className="lp-card-top">
            <span
              className="lp-eyebrow"
              style={{ color: isTod ? "rgba(255,255,255,0.85)" : meta.color }}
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
                  { title: "Action", item: DICE_ACTIONS[diceResult[0]] },
                  { title: "Where", item: DICE_SPOTS[diceResult[1]] },
                  { title: "How Long", item: DICE_DURATION[diceResult[2]] },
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
                    <d.item.Icon size={24} className="text-[#f66668]" aria-hidden="true" />
                    <span className="text-sm font-bold text-[#1a1414]">{d.item.label}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={rollDice}
                className="lp-toolbar-btn lp-toolbar-btn--primary"
                disabled={diceRolling}
              >
                <Dice5 size={16} />
                {diceRolling ? "Rolling..." : "Roll Love Dice"}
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
                {wheelSpinning ? "Spinning..." : "Spin the Wheel"}
              </button>
            </div>
          ) : game.mechanic === "mad-libs" ? (
            /* ── SPECIAL MECHANIC: MAD LIBS ── */
            <div className="w-full max-w-md flex flex-col gap-3 text-left">
              {!madLibDone ? (
                <>
                  <p className="lp-prompt text-center mb-2">Fill in the blanks together!</p>
                  {(
                    [
                      ["adjective", "A funny adjective (e.g., sparkly)"],
                      ["place", "A random place (e.g., a laundromat)"],
                      ["food", "A messy food (e.g., spaghetti)"],
                      ["verb", "A silly verb ending in -ing"],
                      ["petName", "A ridiculous pet name"],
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
                    <Heart size={15} aria-hidden="true" /> Reveal Our Love Story
                  </button>
                </>
              ) : (
                <div className="text-center space-y-4">
                  <p className="lp-prompt">
                    “On our most{" "}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.adjective || "unforgettable"}
                    </span>{" "}
                    date, we ended up at{" "}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.place || "a midnight diner"}
                    </span>{" "}
                    eating{" "}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.food || "tacos"}
                    </span>{" "}
                    while{" "}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.verb || "laughing"}
                    </span>
                    . That&apos;s when I knew you were my forever{" "}
                    <span className="text-[#f66668] underline">
                      {madLibInputs.petName || "snugglebug"}
                    </span>
                    .”
                  </p>
                  <button
                    onClick={() => setMadLibDone(false)}
                    className="lp-toolbar-btn"
                  >
                    Write Another Story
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
                    {timerRunning ? "Counting down..." : "Start 5-Second Timer"}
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
                          <span className="lp-choice-label">{val ? "T" : "F"}</span>
                          <span>{val ? "True" : "False"}</span>
                        </button>
                      );
                    })}
                  </div>
                  {tfGuess !== null && question.explanation && (
                    <p className="text-sm text-[#4f453f] bg-[#f7f2eb] rounded-xl p-3 border border-[#e3d8c9]">
                      {tfGuess === question.answer ? (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700 mr-1">
                          <Check size={14} aria-hidden="true" /> Correct!
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-bold text-rose-700 mr-1">
                          <X size={14} aria-hidden="true" /> Not quite!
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
                      { id: "p1", label: "Partner 1" },
                      { id: "p2", label: "Partner 2" },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      className={`lp-choice-btn ${partnerPick === p.id ? "selected" : ""}`}
                      onClick={() => setPartnerPick(p.id)}
                      style={
                        partnerPick === p.id
                          ? { borderColor: meta.color, background: meta.bg, color: meta.color }
                          : undefined
                      }
                    >
                      <span className="inline-flex items-center gap-2">
                        <User size={15} aria-hidden="true" />
                        {p.label}
                      </span>
                      {partnerPick === p.id && <Check size={16} className="lp-choice-check" />}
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
                          ? { borderColor: meta.color, background: meta.bg, color: meta.color }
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
            <button className="lp-action-btn" onClick={copyQuestion} aria-label="Copy question">
              {copied ? <ClipboardCheck size={15} /> : <Clipboard size={15} />}
              {copied ? "Copied!" : "Copy"}
            </button>
            <button className="lp-action-btn" onClick={share} aria-label="Share question">
              <MessageCircle size={15} />
              Share
            </button>
            <button
              className="lp-action-btn"
              onClick={toggleFavorite}
              aria-label={isFavorite ? "Unsave" : "Save"}
            >
              <Heart size={15} fill={isFavorite ? "currentColor" : "none"} />
              {isFavorite ? "Saved" : "Save"}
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
          aria-label="Previous question"
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        <button
          className="lp-toolbar-btn lp-toolbar-btn--primary"
          onClick={next}
          aria-label="Next question"
        >
          Next Question
          <ChevronRight size={16} />
        </button>

        <button className="lp-toolbar-btn" onClick={shuffle} aria-label="Shuffle">
          <Shuffle size={15} />
          Shuffle
        </button>

        <button className="lp-toolbar-btn" onClick={restart} aria-label="Restart">
          <RotateCcw size={14} />
          Restart
        </button>
      </div>

      <p className="lp-hint">Swipe left / right or use ← → arrow keys to navigate cards</p>

      {toast && (
        <div className="lp-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </main>
  );
}
