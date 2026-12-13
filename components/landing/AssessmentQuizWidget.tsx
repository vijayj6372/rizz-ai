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
import { useLanguage } from "@/context/LanguageContext";
import { formatMessage } from "@/lib/i18n";
import styles from "./AssessmentQuizWidget.module.css";

const STORAGE_KEY = "rizz_app_v2";

interface ToastItem {
  id: number;
  msg: string;
}

const OPTION_KEYS = ["A", "B", "C", "D", "E", "F"];

const QUESTION_ICONS: LucideIcon[] = [
  Shield,
  BatteryCharging,
  MessageCircle,
  Wand2,
  Heart,
  Target,
  Compass,
  Flame,
  Clock,
  User,
];

const PERSONALITY_ICONS: Array<[LucideIcon, LucideIcon]> = [
  [BatteryCharging, Heart],
  [Zap, Wand2],
  [Compass, Flame],
  [Award, Shield],
];

const PLAN_ICONS: LucideIcon[] = [MessageCircle, Flame, BarChart3, Target];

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
  const { messages, localizeHref } = useLanguage();
  const qMessages = messages.home.quiz;
  const quizQuestions = qMessages.questions;
  const personalities = qMessages.personalities;
  const planItems = qMessages.planItems;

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
    if (phase === "quiz" && quizQuestions[currentStep]?.isNameInput) {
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
      setCurrentStep((prev) => Math.min(prev + 1, quizQuestions.length - 1));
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
    showToast(qMessages.bonusToast);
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

  const getPersonalityIndex = (): number => {
    let index = 0;
    if (quizAnswers[2] === 0) index = 1;
    else if (quizAnswers[2] === 3) index = 2;
    else if (quizAnswers[0] === 4) index = 3;
    return index < personalities.length ? index : 0;
  };

  const totalSteps = quizQuestions.length;
  const activeQuestion = quizQuestions[currentStep];
  const progressScale = (currentStep + 1) / totalSteps;
  const profileIndex = getPersonalityIndex();
  const profile = personalities[profileIndex] || personalities[0];
  const QuestionIcon = QUESTION_ICONS[currentStep % QUESTION_ICONS.length];
  const [Insight1Icon, Insight2Icon] =
    PERSONALITY_ICONS[profileIndex % PERSONALITY_ICONS.length];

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
            {currentStep > 0 ? (
              <button
                type="button"
                className={styles.quizBackBtn}
                onClick={handlePrevStep}
                aria-label={qMessages.previousQuestionAria}
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
            ) : (
              <span className={styles.quizBrandBadge}>{qMessages.styleCheckBadge}</span>
            )}

            <div className={styles.progressCluster}>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuenow={currentStep + 1}
                aria-valuemin={1}
                aria-valuemax={totalSteps}
                aria-label={qMessages.assessmentProgressAria}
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
              <div className={styles.questionIconBadge} aria-hidden="true">
                <QuestionIcon size={20} strokeWidth={2} />
              </div>
              <h2 className={styles.questionTitle}>{activeQuestion.title}</h2>
              <p className={styles.questionDesc}>{activeQuestion.desc}</p>
            </div>

            {activeQuestion.isNameInput ? (
              <div className={styles.nameStepWrap}>
                <label htmlFor="quiz-user-name" className="sr-only">
                  {qMessages.yourFirstNameSr}
                </label>
                <input
                  id="quiz-user-name"
                  ref={nameInputRef}
                  type="text"
                  className={styles.nameInput}
                  placeholder={qMessages.enterFirstNamePlaceholder}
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
                  <span>{qMessages.viewDatingProfileBtn}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className={styles.optionsGrid} role="radiogroup" aria-label={activeQuestion.title}>
                {activeQuestion.options?.map((optText, idx) => {
                  const isSelected = quizAnswers[currentStep] === idx;
                  return (
                    <button
                      key={`${currentStep}-${idx}`}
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
                      <span className={styles.optionLabel}>{optText}</span>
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
              {qMessages.personalizedArchetype}
            </span>
            <h2 className={styles.resultTitle}>
              {userName.trim()
                ? `${formatMessage(qMessages.yourePrefixNamed, { name: userName.trim() })} `
                : `${qMessages.yourePrefix} `}
              <span className={styles.resultTitleAccent}>{profile.title}</span>
            </h2>
            <p className={styles.resultDesc}>{profile.desc}</p>

            <div className={styles.resultActions}>
              <Link href={localizeHref("/upload-screenshot")} onClick={() => playClickSound()} className={styles.primaryBtn} style={{ width: "auto" }}>
                <span>{qMessages.openAiWingman}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button type="button" className={styles.secondaryBtn} onClick={handleRetakeQuiz}>
                <RotateCcw size={15} aria-hidden="true" />
                <span>{qMessages.retakeAssessment}</span>
              </button>
            </div>
          </div>

          <section aria-labelledby="quiz-insights-heading" className={styles.sectionBlock}>
            <h3 id="quiz-insights-heading" className={styles.sectionHeading}>
              {qMessages.whatWeLearned}
            </h3>

            <div className={styles.insightsGrid}>
              <div className={styles.insightCard}>
                <h4 className={styles.insightTitle}>
                  <Insight1Icon size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                  <span>{profile.insight1Title}</span>
                </h4>
                <p className={styles.insightDesc}>{profile.insight1Desc}</p>
              </div>

              <div className={styles.insightCard}>
                <h4 className={styles.insightTitle}>
                  <Insight2Icon size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                  <span>{profile.insight2Title}</span>
                </h4>
                <p className={styles.insightDesc}>{profile.insight2Desc}</p>
              </div>

              {!insightsRevealed ? (
                <button
                  type="button"
                  className={styles.revealInsightsBtn}
                  onClick={handleRevealInsights}
                >
                  <PlusCircle size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  <span>{qMessages.revealBonusBtn}</span>
                </button>
              ) : (
                <>
                  <div className={styles.insightCard}>
                    <h4 className={styles.insightTitle}>
                      <TrendingUp size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                      <span>{qMessages.rapidGrowthTitle}</span>
                    </h4>
                    <p className={styles.insightDesc}>
                      {qMessages.rapidGrowthDesc}
                    </p>
                  </div>
                  <div className={styles.insightCard}>
                    <h4 className={styles.insightTitle}>
                      <Target size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                      <span>{qMessages.contextFramingTitle}</span>
                    </h4>
                    <p className={styles.insightDesc}>
                      {qMessages.contextFramingDesc}
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className={styles.highlightSplit}>
              <div className={styles.highlightCardCoral}>
                <div className={styles.highlightTag}>
                  <Heart size={14} aria-hidden="true" />
                  {qMessages.coreStrengthTag}
                </div>
                <h4 className={styles.highlightTitle}>{profile.superpowerTitle}</h4>
                <p className={styles.highlightDesc}>{profile.superpowerDesc}</p>
              </div>

              <div className={styles.highlightCardIndigo}>
                <div className={`${styles.highlightTag} ${styles.highlightTagIndigo}`}>
                  <Flame size={14} aria-hidden="true" />
                  {qMessages.growthEdgeTag}
                </div>
                <h4 className={styles.highlightTitle}>{profile.growthTitle}</h4>
                <p className={styles.highlightDesc}>{profile.growthDesc}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="quiz-plan-heading" className={styles.sectionBlock}>
            <h3 id="quiz-plan-heading" className={styles.sectionHeading}>
              {qMessages.recommendedNextTools}
            </h3>

            <div className={styles.planGrid}>
              {planItems.map((item, idx) => {
                const ItemIcon = PLAN_ICONS[idx % PLAN_ICONS.length];
                return (
                  <Link
                    key={item.href}
                    href={localizeHref(item.href)}
                    onClick={() => playClickSound()}
                    className={styles.planCard}
                  >
                    <h4 className={styles.planTitle} style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                      <ItemIcon size={16} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
                      <span>{item.title}</span>
                    </h4>
                    <p className={styles.planDesc}>{item.desc}</p>
                    <span className={styles.planCta}>
                      {messages.common.openTool} <ArrowRight size={13} aria-hidden="true" />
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
