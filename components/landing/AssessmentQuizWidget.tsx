"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BatteryCharging,
  Check,
  Clock,
  Compass,
  Flame,
  Heart,
  MessageCircle,
  PlusCircle,
  RotateCcw,
  Shield,
  Target,
  TrendingUp,
  User,
  Wand2,
  Zap,
} from "lucide-react";
import { playClickSound } from "@/lib/sound";
import styles from "./AssessmentQuizWidget.module.css";

const STORAGE_KEY = "rizz_app_v2";

interface QuizOption {
  text: string;
}

interface QuizQuestion {
  icon: LucideIcon;
  title: string;
  desc: string;
  options?: QuizOption[];
  isNameInput?: boolean;
}

interface PersonalityInsight {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface PersonalityProfile {
  title: string;
  desc: string;
  superpowerTitle: string;
  superpowerDesc: string;
  growthTitle: string;
  growthDesc: string;
  insight1: PersonalityInsight;
  insight2: PersonalityInsight;
}

interface ToastItem {
  id: number;
  msg: string;
}

const OPTION_KEYS = ["A", "B", "C", "D", "E", "F"];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    icon: Shield,
    title: "How confident do you feel in social situations?",
    desc: "Be honest — your answers tailor the coaching tone and opener suggestions.",
    options: [
      { text: "Not confident at all" },
      { text: "Somewhat shy" },
      { text: "Depends on the situation" },
      { text: "Pretty confident" },
      { text: "Extremely confident" },
    ],
  },
  {
    icon: BatteryCharging,
    title: "How do you feel after spending time with people?",
    desc: "We match conversation pacing to how you naturally recharge.",
    options: [
      { text: "Usually drained — I need alone time to recharge" },
      { text: "It depends on who I'm with" },
      { text: "Pretty neutral either way" },
      { text: "Usually energized — I love being around people" },
    ],
  },
  {
    icon: MessageCircle,
    title: "What brings you here today?",
    desc: "Pick the main goal you want to prioritize first.",
    options: [
      { text: "Get better at texting" },
      { text: "Talk to people I just met" },
      { text: "Get better at flirting" },
      { text: "Improve my dating life" },
      { text: "Deepen my current relationship" },
    ],
  },
  {
    icon: Wand2,
    title: "How do you typically start conversations?",
    desc: "Choose the opener style that feels most natural to you.",
    options: [
      { text: "I wait for others to approach me" },
      { text: "A simple hello or hi" },
      { text: "I ask a question about something around us" },
      { text: "I give a genuine compliment" },
      { text: "I lead with humor" },
    ],
  },
  {
    icon: Heart,
    title: "What's your natural social strength?",
    desc: "Lean into what already comes effortlessly.",
    options: [
      { text: "I'm a great listener" },
      { text: "I understand how others feel" },
      { text: "I can make people laugh" },
      { text: "I tell great stories" },
      { text: "I ask thoughtful questions" },
      { text: "I'm still figuring it out" },
    ],
  },
  {
    icon: Target,
    title: "What's your biggest social challenge?",
    desc: "We'll highlight the tools that directly solve this hurdle.",
    options: [
      { text: "Social anxiety" },
      { text: "Fear of rejection" },
      { text: "Running out of things to say" },
      { text: "Reading social cues" },
      { text: "Being my authentic self" },
      { text: "Following up and keeping momentum" },
    ],
  },
  {
    icon: Compass,
    title: "When does hesitation hit you hardest?",
    desc: "Pinpointing the moment helps us suggest better timing.",
    options: [
      { text: "Walking up to someone new" },
      { text: "When all eyes are on me" },
      { text: "Awkward pauses in conversation" },
      { text: "Fear of being rejected" },
      { text: "Making small talk" },
      { text: "I rarely feel hesitant" },
    ],
  },
  {
    icon: Flame,
    title: "Imagine your ideal social self — what changes most?",
    desc: "Pick the outcome that matters most to you.",
    options: [
      { text: "Conversations would feel effortless" },
      { text: "I'd leave lasting impressions" },
      { text: "I'd build deeper connections" },
      { text: "I'd walk into any room with confidence" },
      { text: "I'd be unapologetically myself" },
    ],
  },
  {
    icon: Clock,
    title: "How much time can you dedicate each day?",
    desc: "Choose a cadence that fits your actual schedule.",
    options: [
      { text: "5 minutes a day" },
      { text: "15 minutes a day" },
      { text: "30 minutes a day" },
      { text: "Flexible — whenever I can" },
    ],
  },
  {
    icon: User,
    title: "What should we call you?",
    desc: "Final step — personalize your communication profile.",
    isNameInput: true,
  },
];

const PERSONALITIES: PersonalityProfile[] = [
  {
    title: "The Thoughtful Observer",
    desc: "You process deeply before speaking and catch nuances others miss. Your next leap is turning those sharp observations into low-pressure, confident openers.",
    superpowerTitle: "Emotional Intelligence",
    superpowerDesc:
      "You read room energy naturally. Validate the other person's tone before steering the thread forward.",
    growthTitle: "Translating Thought Into Action",
    growthDesc:
      "Send the shorter message instead of over-editing. Momentum matters more than drafting the perfect line.",
    insight1: {
      icon: BatteryCharging,
      title: "Energy-Conscious Pacing",
      desc: "High-signal replies keep your conversations engaging without draining your social battery.",
    },
    insight2: {
      icon: Heart,
      title: "1-on-1 Depth",
      desc: "You shine in focused chats — structured follow-up questions turn small talk into real warmth.",
    },
  },
  {
    title: "The Charismatic Connector",
    desc: "You bring buoyant warmth to new introductions and keep threads flowing. Slowing down occasionally adds deeper intrigue alongside your easy charm.",
    superpowerTitle: "Social Alignment",
    superpowerDesc:
      "You match other people's energy smoothly so matches feel relaxed, heard, and eager to reply.",
    growthTitle: "Intentional Listening",
    growthDesc:
      "Let playful teasing breathe with curious follow-ups so attraction turns into lasting trust.",
    insight1: {
      icon: Zap,
      title: "Fast Momentum",
      desc: "Your strongest results come from quick, vivid callbacks to details in someone's profile.",
    },
    insight2: {
      icon: Wand2,
      title: "Natural Magnetism",
      desc: "Keep conversations moving toward low-friction first plans rather than stalling in endless texting.",
    },
  },
  {
    title: "The Witty Conversationalist",
    desc: "Your humor breaks the ice quickly and keeps chats memorable. Blending sincerity between punchlines makes your vibe irresistible.",
    superpowerTitle: "Creative Spark",
    superpowerDesc:
      "You spot playful angles immediately, defusing awkwardness and making replies genuinely fun to open.",
    growthTitle: "Warmth Between the Jokes",
    growthDesc:
      "Pair banter with genuine curiosity so matches feel connected to you, not just entertained.",
    insight1: {
      icon: Compass,
      title: "Sharp Framing",
      desc: "Short playful callbacks consistently outperform long explanations in your message style.",
    },
    insight2: {
      icon: Flame,
      title: "Icebreaker Edge",
      desc: "Switch smoothly from comedy to sincere plan-making after two or three strong exchanges.",
    },
  },
  {
    title: "The Bold Initiator",
    desc: "You take clear initiative without waiting around. Balancing direct confidence with thoughtful curiosity keeps every conversation collaborative.",
    superpowerTitle: "Clear Direction",
    superpowerDesc:
      "Decisiveness removes texting ambiguity and moves promising chats naturally toward real dates.",
    growthTitle: "Inviting the Other Voice",
    growthDesc:
      "Leave easy hooks and open questions so matches step into the spotlight right beside you.",
    insight1: {
      icon: Award,
      title: "Action Bias",
      desc: "Direct, calm confidence sets you apart cleanly from hesitant openers.",
    },
    insight2: {
      icon: Shield,
      title: "Grounded Composure",
      desc: "Pair your bold openers with relaxed tone shifts to keep chemistry playful rather than intense.",
    },
  },
];

const PLAN_ITEMS = [
  {
    icon: MessageCircle,
    title: "AI Chat Wingman",
    desc: "Upload a screenshot for tailored Witty, Smooth, or Bold replies.",
    href: "/upload-screenshot",
  },
  {
    icon: Target,
    title: "Daily Drills",
    desc: "Browse 200+ practical grooming, framing, and style upgrades.",
    href: "/looksmaxing/tips",
  },
  {
    icon: Flame,
    title: "Openers & Lines",
    desc: "Dial your spice slider for fresh conversation starters anytime.",
    href: "/pickup-line",
  },
  {
    icon: BarChart3,
    title: "Love & Game Hub",
    desc: "Explore 93 couple games, crush analyzers, and compatibility reads.",
    href: "/couple-games",
  },
];

function saveQuizState(quizAnswers: Record<number, number>, userName: string, onboarded: boolean) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const nextState: Record<string, unknown> = {
      ...existing,
      quizAnswers,
      userName,
      onboarded,
    };
    delete nextState.currentImage;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore storage errors
  }
}

export function AssessmentQuizWidget() {
  const [phase, setPhase] = useState<"quiz" | "result">("quiz");
  const [currentStep, setCurrentStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [userName, setUserName] = useState("");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [insightsRevealed, setInsightsRevealed] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { userName?: string };
        if (typeof parsed.userName === "string") {
          setUserName(parsed.userName);
        }
      }
    } catch {
      // Ignore storage errors
    }

    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase === "quiz" && QUIZ_QUESTIONS[currentStep]?.isNameInput) {
      const timer = setTimeout(() => {
        const el = nameInputRef.current;
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [phase, currentStep]);

  const showToast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg }]);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2600);
  }, []);

  const handleSelectOption = (idx: number) => {
    if (isTransitioning) return;
    playClickSound();
    setIsTransitioning(true);

    const updatedAnswers = { ...quizAnswers, [currentStep]: idx };
    setQuizAnswers(updatedAnswers);
    saveQuizState(updatedAnswers, userName, false);

    stepTimerRef.current = setTimeout(() => {
      setCurrentStep((prev) => Math.min(prev + 1, QUIZ_QUESTIONS.length - 1));
      setIsTransitioning(false);
    }, 210);
  };

  const handlePrevStep = () => {
    if (currentStep > 0 && !isTransitioning) {
      playClickSound();
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinishQuiz = () => {
    const trimmed = userName.trim();
    if (!trimmed) return;
    playClickSound();
    setUserName(trimmed);
    saveQuizState(quizAnswers, trimmed, true);
    setInsightsRevealed(false);
    setPhase("result");
  };

  const handleRevealInsights = () => {
    playClickSound();
    setInsightsRevealed(true);
    showToast("Bonus communication insights revealed");
  };

  const handleRetakeQuiz = () => {
    playClickSound();
    if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    setQuizAnswers({});
    setCurrentStep(0);
    setIsTransitioning(false);
    setInsightsRevealed(false);
    saveQuizState({}, userName, false);
    setPhase("quiz");
  };

  const getPersonalityProfile = (): PersonalityProfile => {
    let index = 0;
    if (quizAnswers[2] === 0) index = 1;
    else if (quizAnswers[2] === 3) index = 2;
    else if (quizAnswers[0] === 4) index = 3;
    return PERSONALITIES[index] || PERSONALITIES[0];
  };

  const totalSteps = QUIZ_QUESTIONS.length;
  const activeQuestion = QUIZ_QUESTIONS[currentStep];
  const progressScale = (currentStep + 1) / totalSteps;
  const profile = getPersonalityProfile();
  const QuestionIcon = activeQuestion.icon;
  const Insight1Icon = profile.insight1.icon;
  const Insight2Icon = profile.insight2.icon;

  return (
    <div className={styles.wrapper}>
      {toasts.length > 0 && (
        <div aria-live="polite" className={styles.toastShelf}>
          {toasts.map((toast) => (
            <div key={toast.id} className={styles.toastPill}>
              <Check size={14} className="text-[#4ade80]" aria-hidden="true" />
              <span>{toast.msg}</span>
            </div>
          ))}
        </div>
      )}

      {phase === "quiz" ? (
        <div>
          {/* Progress Header */}
          <div className={styles.quizHeader}>
            <button
              type="button"
              className={styles.quizBackBtn}
              onClick={handlePrevStep}
              disabled={currentStep === 0}
              aria-label="Previous question"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>

            <div className={styles.progressCluster}>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuenow={currentStep + 1}
                aria-valuemin={1}
                aria-valuemax={totalSteps}
                aria-label="Assessment progress"
              >
                <div
                  className={styles.progressFill}
                  style={{ transform: `scaleX(${progressScale})` }}
                />
              </div>

              <span className={styles.stepCounter}>
                {currentStep + 1} / {totalSteps}
              </span>
            </div>
          </div>

          {/* Question & Interactive Controls */}
          <div className={styles.quizBody} key={currentStep}>
            <div className={styles.questionBlock}>
              <h3 className={styles.questionTitle}>
                <QuestionIcon size={22} strokeWidth={1.75} className="shrink-0 text-[#e03f52]" aria-hidden="true" />
                <span>{activeQuestion.title}</span>
              </h3>
              <p className={styles.questionDesc}>{activeQuestion.desc}</p>
            </div>

            {activeQuestion.isNameInput ? (
              <div className={styles.nameStepWrap}>
                <label htmlFor="quiz-user-name" className="sr-only">
                  Your first name
                </label>
                <input
                  id="quiz-user-name"
                  ref={nameInputRef}
                  type="text"
                  className={styles.nameInput}
                  placeholder="Enter your first name..."
                  maxLength={30}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleFinishQuiz();
                    }
                  }}
                />
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={handleFinishQuiz}
                  disabled={userName.trim().length === 0}
                >
                  <span>View Your Dating Profile</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className={styles.optionsGrid} role="radiogroup" aria-label={activeQuestion.title}>
                {activeQuestion.options?.map((opt, idx) => {
                  const isSelected = quizAnswers[currentStep] === idx;
                  return (
                    <button
                      key={opt.text}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`${styles.optionCard} ${
                        isSelected ? styles.optionCardSelected : ""
                      }`}
                      onClick={() => handleSelectOption(idx)}
                    >
                      <span className={styles.optionKey} aria-hidden="true">
                        {OPTION_KEYS[idx] ?? idx + 1}
                      </span>
                      <span className={styles.optionLabel}>{opt.text}</span>
                      <span className={styles.optionRadio} aria-hidden="true">
                        {isSelected && <Check size={12} strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.resultPage}>
          <div className={styles.resultHero}>
            <span className={styles.resultPill}>
              <Compass size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              Personalized Style Archetype
            </span>
            <h3 className={styles.resultTitle}>
              {userName ? `${userName}, you're ` : "You're "}
              <span className={styles.resultTitleAccent}>{profile.title}</span>
            </h3>
            <p className={styles.resultDesc}>{profile.desc}</p>

            <div className={styles.resultActions}>
              <Link href="/upload-screenshot" onClick={() => playClickSound()} className={styles.primaryBtn} style={{ width: "auto" }}>
                <span>Open AI Wingman</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button type="button" className={styles.secondaryBtn} onClick={handleRetakeQuiz}>
                <RotateCcw size={15} aria-hidden="true" />
                <span>Retake Assessment</span>
              </button>
            </div>
          </div>

          <section aria-labelledby="quiz-insights-heading" className={styles.sectionBlock}>
            <h4 id="quiz-insights-heading" className={styles.sectionHeading}>
              What We Learned About Your Style
            </h4>

            <div className={styles.insightsGrid}>
              <div className={styles.insightCard}>
                <h5 className={styles.insightTitle}>
                  <Insight1Icon size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                  <span>{profile.insight1.title}</span>
                </h5>
                <p className={styles.insightDesc}>{profile.insight1.desc}</p>
              </div>

              <div className={styles.insightCard}>
                <h5 className={styles.insightTitle}>
                  <Insight2Icon size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                  <span>{profile.insight2.title}</span>
                </h5>
                <p className={styles.insightDesc}>{profile.insight2.desc}</p>
              </div>

              {!insightsRevealed ? (
                <button
                  type="button"
                  className={styles.revealInsightsBtn}
                  onClick={handleRevealInsights}
                >
                  <PlusCircle size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span>Reveal 2 Bonus Communication Insights</span>
                </button>
              ) : (
                <>
                  <div className={styles.insightCard}>
                    <h5 className={styles.insightTitle}>
                      <TrendingUp size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                      <span>Rapid Growth Momentum</span>
                    </h5>
                    <p className={styles.insightDesc}>
                      Consistent micro-adjustments in opener tone tend to double reply rates within
                      your first week of conversations.
                    </p>
                  </div>
                  <div className={styles.insightCard}>
                    <h5 className={styles.insightTitle}>
                      <Target size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                      <span>Context Framing Edge</span>
                    </h5>
                    <p className={styles.insightDesc}>
                      Referencing one tiny detail from a match&apos;s photo or prompt immediately
                      separates your text from generic greetings.
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className={styles.highlightSplit}>
              <div className={styles.highlightCardCoral}>
                <div className={styles.highlightTag}>
                  <Heart size={14} aria-hidden="true" />
                  Your Core Strength
                </div>
                <h5 className={styles.highlightTitle}>{profile.superpowerTitle}</h5>
                <p className={styles.highlightDesc}>{profile.superpowerDesc}</p>
              </div>

              <div className={styles.highlightCardIndigo}>
                <div className={`${styles.highlightTag} ${styles.highlightTagIndigo}`}>
                  <Flame size={14} aria-hidden="true" />
                  Your Growth Edge
                </div>
                <h5 className={styles.highlightTitle}>{profile.growthTitle}</h5>
                <p className={styles.highlightDesc}>{profile.growthDesc}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="quiz-plan-heading" className={styles.sectionBlock}>
            <h4 id="quiz-plan-heading" className={styles.sectionHeading}>
              Recommended Next Tools
            </h4>

            <div className={styles.planGrid}>
              {PLAN_ITEMS.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => playClickSound()}
                    className={styles.planCard}
                  >
                    <h5 className={styles.planTitle} style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                      <ItemIcon size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                      <span>{item.title}</span>
                    </h5>
                    <p className={styles.planDesc}>{item.desc}</p>
                    <span className={styles.planCta}>
                      Open tool <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
