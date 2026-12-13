"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeftRight,
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  Compass,
  Copy,
  Flame,
  Heart,
  MapPin,
  Moon,
  RefreshCw,
  Share2,
  ShieldCheck,
  Star,
  Sun,
  User,
  Zap,
} from "lucide-react";
import { CopiedToast } from "@/components/CopiedToast";
import { PageLayout } from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";
import { formatMessage, type LanguageCode } from "@/lib/i18n";
import type { LocaleMessages } from "@/locales/types";
import { playClickSound } from "@/lib/sound";
import { getLoveTestData } from "@/data/loveTestData";
import styles from "./LoveTest.module.css";

// Deterministic hash based on characters of the combined names
function calculateLoveResult(
  name1: string,
  name2: string,
  language: LanguageCode,
  ltMessages: LocaleMessages["loveTest"]
) {
  const n1 = name1.trim().toLowerCase();
  const n2 = name2.trim().toLowerCase();
  const data = getLoveTestData(language);

  // Sort to ensure identical pairs stay symmetric
  const combined = [n1, n2].sort().join("+");

  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  hash = Math.abs(hash);

  const score = 45 + (hash % 55);

  let stars = 3;
  let ratingText = ltMessages.ratings.good.title;
  let subText = ltMessages.ratings.good.sub;

  if (score < 55) {
    stars = 2;
    ratingText = ltMessages.ratings.average.title;
    subText = ltMessages.ratings.average.sub;
  } else if (score < 75) {
    stars = 3;
    ratingText = ltMessages.ratings.good.title;
    subText = ltMessages.ratings.good.sub;
  } else if (score < 90) {
    stars = 4;
    ratingText = ltMessages.ratings.veryHigh.title;
    subText = ltMessages.ratings.veryHigh.sub;
  } else {
    stars = 5;
    ratingText = ltMessages.ratings.outstanding.title;
    subText = ltMessages.ratings.outstanding.sub;
  }

  const vibeIndex = hash % data.vibes.length;
  const statusIndex = (hash >> 1) % data.statuses.length;
  const colorIndex = (hash >> 2) % data.colors.length;
  const dayIndex = (hash >> 3) % data.days.length;
  const symbolIndex = (hash >> 4) % data.symbols.length;

  const sunIndex = (hash >> 5) % data.sunSigns.length;
  const moonIndex = (hash >> 6) % data.moonSigns.length;
  const risingIndex = (hash >> 7) % data.risingSigns.length;

  const meetingIndex = (hash >> 8) % data.firstMeetingIdeas.length;
  const marriageIndex = (hash >> 9) % data.marriageTimelines.length;
  const dateLocationIndex = (hash >> 10) % data.perfectDateLocations.length;
  const dateIdeaIndex = (hash >> 11) % data.perfectDateIdeas.length;
  const commonInterestIndex = (hash >> 12) % data.commonInterests.length;

  const forecastIndex = (hash >> 13) % data.futureForecasts.length;

  const intimacy = 40 + ((hash >> 14) % 59);
  const trust = 50 + ((hash >> 15) % 49);
  const love = 40 + ((hash >> 16) % 59);
  const longTerm = 45 + ((hash >> 17) % 54);

  const spiritual = 40 + ((hash >> 18) % 59);
  const intellectual = 40 + ((hash >> 19) % 59);
  const behavior = 45 + ((hash >> 20) % 54);
  const karmic = 50 + ((hash >> 21) % 49);

  return {
    score,
    stars,
    ratingText,
    subText,
    vibe: data.vibes[vibeIndex],
    status: data.statuses[statusIndex],
    color: data.colors[colorIndex],
    day: data.days[dayIndex],
    symbol: data.symbols[symbolIndex],
    sunSign: data.sunSigns[sunIndex],
    moonSign: data.moonSigns[moonIndex],
    risingSign: data.risingSigns[risingIndex],
    firstMeeting: data.firstMeetingIdeas[meetingIndex],
    marriageTimeline: data.marriageTimelines[marriageIndex],
    perfectLocation: data.perfectDateLocations[dateLocationIndex],
    perfectIdea: data.perfectDateIdeas[dateIdeaIndex],
    commonInterest: data.commonInterests[commonInterestIndex],
    forecast: data.futureForecasts[forecastIndex],
    dimensions: { intimacy, trust, love, longTerm },
    energies: { spiritual, intellectual, behavior, karmic },
  };
}

type LoveResult = ReturnType<typeof calculateLoveResult>;
type MetricTab = "dimensions" | "energies";

const SAMPLE_PAIRS = [
  { p1: "Maya", p2: "Liam" },
  { p1: "Priya", p2: "Vijay" },
  { p1: "Sofia", p2: "Noah" },
];

const RING_RADIUS = 62;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand("copy");
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}

export default function LoveTestPage() {
  const router = useRouter();
  const { language, messages, localizeHref } = useLanguage();
  const lt = messages.loveTest;
  const c = messages.common;
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name1?: string; name2?: string }>({});

  const [loading, setLoading] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState<LoveResult | null>(null);
  const [submittedPair, setSubmittedPair] = useState<{ p1: string; p2: string } | null>(null);
  const [metricTab, setMetricTab] = useState<MetricTab>("dimensions");
  const [ringReady, setRingReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPendingTimers = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  useEffect(() => {
    if (!showResult) {
      setRingReady(false);
      return;
    }
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setRingReady(true);
      return;
    }

    const frame = requestAnimationFrame(() => {
      setRingReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [showResult, resultData]);

  useEffect(() => {
    if (showResult && submittedPair) {
      setResultData(calculateLoveResult(submittedPair.p1, submittedPair.p2, language, lt));
    }
  }, [language, showResult, submittedPair, lt]);

  const runCompatibilityCheck = useCallback(
    (rawOne: string, rawTwo: string) => {
      const trimmedOne = rawOne.trim();
      const trimmedTwo = rawTwo.trim();
      const nextErrors: { name1?: string; name2?: string } = {};

      if (!trimmedOne) {
        nextErrors.name1 = lt.errFirst;
      }
      if (!trimmedTwo) {
        nextErrors.name2 = lt.errSecond;
      }

      if (nextErrors.name1 || nextErrors.name2) {
        setFieldErrors(nextErrors);
        return;
      }

      playClickSound();
      clearPendingTimers();
      setFieldErrors({});
      setShowResult(false);
      setRingReady(false);
      setLoading(true);
      setLoadingStepIndex(0);

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const totalDelayMs = prefersReduced ? 350 : 1400;
      const stepIntervalMs = prefersReduced ? 350 : 340;

      let step = 0;
      intervalRef.current = setInterval(() => {
        step += 1;
        if (step < lt.loadingSteps.length) {
          setLoadingStepIndex(step);
        }
      }, stepIntervalMs);

      timeoutRef.current = setTimeout(() => {
        clearPendingTimers();
        const computed = calculateLoveResult(trimmedOne, trimmedTwo, language, lt);
        setSubmittedPair({ p1: trimmedOne, p2: trimmedTwo });
        setResultData(computed);
        setMetricTab("dimensions");
        setLoading(false);
        setShowResult(true);

        requestAnimationFrame(() => {
          resultsRef.current?.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            block: "start",
          });
          resultHeadingRef.current?.focus({ preventScroll: true });
        });
      }, totalDelayMs);
    },
    [clearPendingTimers, language, lt]
  );

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    runCompatibilityCheck(name1, name2);
  };

  const handleSwapNames = () => {
    playClickSound();
    setName1(name2);
    setName2(name1);
    setFieldErrors({});
  };

  const handleSelectSample = (p1: string, p2: string) => {
    setName1(p1);
    setName2(p2);
    runCompatibilityCheck(p1, p2);
  };

  const handleReset = () => {
    playClickSound();
    clearPendingTimers();
    setName1("");
    setName2("");
    setFieldErrors({});
    setShowResult(false);
    setResultData(null);
    setSubmittedPair(null);
  };

  const handleCopyResults = async () => {
    if (!resultData || !submittedPair) return;
    playClickSound();

    const shareText = [
      `${lt.overallSynergy} — ${submittedPair.p1} & ${submittedPair.p2}`,
      `${resultData.score}% (${resultData.stars}/5 — ${resultData.ratingText})`,
      `${lt.signatureVibe}: ${resultData.vibe.name}`,
      `${lt.archetypeStatus}: ${resultData.status.name}`,
      `${lt.hue} · ${lt.powerDay}: ${resultData.color.name} · ${resultData.day.name}`,
      `${lt.totem}: ${resultData.symbol.name}`,
      `${lt.marriageHorizon}: ${resultData.marriageTimeline}`,
    ].join("\n");

    let didCopy = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareText);
        didCopy = true;
      } catch {
        didCopy = fallbackCopyText(shareText);
      }
    } else {
      didCopy = fallbackCopyText(shareText);
    }

    if (didCopy) {
      setCopied(true);
    }
  };

  const handleShare = async () => {
    if (!resultData || !submittedPair) return;
    playClickSound();

    const shareText = formatMessage(lt.shareTextTemplate, {
      n1: submittedPair.p1,
      n2: submittedPair.p2,
      score: resultData.score,
      title: resultData.ratingText,
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${submittedPair.p1} & ${submittedPair.p2} — ${c.brandPrimary} ${c.brandAccent}`,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") {
          return;
        }
      }
    }
    await handleCopyResults();
  };

  const hideToast = useCallback(() => {
    setCopied(false);
  }, []);

  const handleBack = () => {
    playClickSound();
    const historyState =
      typeof window !== "undefined" ? (window.history.state as { __NA?: boolean } | null) : null;
    const sameOriginReferrer =
      typeof document !== "undefined" &&
      Boolean(document.referrer) &&
      document.referrer.startsWith(window.location.origin);

    if ((historyState?.__NA || sameOriginReferrer) && window.history.length > 1) {
      router.back();
    } else {
      router.push(localizeHref("/"));
    }
  };

  const ringOffset =
    resultData && ringReady
      ? RING_CIRCUMFERENCE * (1 - resultData.score / 100)
      : RING_CIRCUMFERENCE;

  const activeMeters =
    resultData === null
      ? []
      : metricTab === "dimensions"
        ? [
            { label: lt.dimensions.intimacy, value: resultData.dimensions.intimacy },
            { label: lt.dimensions.trust, value: resultData.dimensions.trust },
            { label: lt.dimensions.love, value: resultData.dimensions.love },
            { label: lt.dimensions.longTerm, value: resultData.dimensions.longTerm },
          ]
        : [
            { label: lt.energies.spiritual, value: resultData.energies.spiritual },
            { label: lt.energies.intellectual, value: resultData.energies.intellectual },
            { label: lt.energies.behavior, value: resultData.energies.behavior },
            { label: lt.energies.karmic, value: resultData.energies.karmic },
          ];

  return (
    <PageLayout variant="dark">
      <div className={styles.pageShell}>
        <div className={styles.topBackRow}>
          <button
            type="button"
            onClick={handleBack}
            aria-label={c.goBack}
            className={styles.backIconBtn}
          >
            <ChevronLeft size={22} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
        {!loading && !showResult && (
          <section aria-labelledby="lovetest-composer-title" className={styles.composerSection}>
            <header className={styles.composerHeader}>
              <h1 id="lovetest-composer-title" className={styles.composerHeadline}>
                {lt.headlineStart}
                <span className={styles.composerHeadlineAccent}>{lt.headlineAccent}</span>
              </h1>
              <p className={styles.composerLead}>
                {lt.lead}
              </p>
            </header>

            <form onSubmit={handleCalculate} noValidate className={styles.composerCard}>
              <div className={styles.inputPairRow}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="love-name-1" className={styles.fieldLabel}>
                    <User size={15} className={styles.fieldLabelIcon} aria-hidden="true" />
                    {lt.partnerOne}
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      id="love-name-1"
                      type="text"
                      name="partnerOne"
                      autoComplete="given-name"
                      value={name1}
                      onChange={(e) => {
                        setName1(e.target.value);
                        if (fieldErrors.name1) {
                          setFieldErrors((prev) => ({ ...prev, name1: undefined }));
                        }
                      }}
                      placeholder={lt.firstNamePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name1)}
                      aria-describedby={fieldErrors.name1 ? "love-name-1-error" : undefined}
                      className={`${styles.nameInput} ${
                        fieldErrors.name1 ? styles.nameInputInvalid : ""
                      }`}
                    />
                  </div>
                  {fieldErrors.name1 && (
                    <span id="love-name-1-error" role="alert" className={styles.fieldError}>
                      <AlertCircle size={14} aria-hidden="true" />
                      {fieldErrors.name1}
                    </span>
                  )}
                </div>

                <div className={styles.swapColumn}>
                  <button
                    type="button"
                    onClick={handleSwapNames}
                    aria-label={lt.swapAria}
                    title={lt.swapAria}
                    className={styles.swapBtn}
                  >
                    <ArrowLeftRight size={17} aria-hidden="true" />
                  </button>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="love-name-2" className={styles.fieldLabel}>
                    <User size={15} className={styles.fieldLabelIcon} aria-hidden="true" />
                    {lt.partnerTwo}
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      id="love-name-2"
                      type="text"
                      name="partnerTwo"
                      autoComplete="off"
                      value={name2}
                      onChange={(e) => {
                        setName2(e.target.value);
                        if (fieldErrors.name2) {
                          setFieldErrors((prev) => ({ ...prev, name2: undefined }));
                        }
                      }}
                      placeholder={lt.partnerNamePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name2)}
                      aria-describedby={fieldErrors.name2 ? "love-name-2-error" : undefined}
                      className={`${styles.nameInput} ${
                        fieldErrors.name2 ? styles.nameInputInvalid : ""
                      }`}
                    />
                  </div>
                  {fieldErrors.name2 && (
                    <span id="love-name-2-error" role="alert" className={styles.fieldError}>
                      <AlertCircle size={14} aria-hidden="true" />
                      {fieldErrors.name2}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.composerActions}>
                <button type="submit" className={styles.primaryBtn}>
                  <Compass size={18} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  {lt.revealBtn}
                </button>

                <div className={styles.presetRow}>
                  <span className={styles.presetLabel}>{lt.quickPreview}</span>
                  {SAMPLE_PAIRS.map((pair) => (
                    <button
                      key={`${pair.p1}-${pair.p2}`}
                      type="button"
                      onClick={() => handleSelectSample(pair.p1, pair.p2)}
                      className={styles.presetChip}
                    >
                      {pair.p1} &amp; {pair.p2}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.composerMeta}>
                <ShieldCheck size={15} aria-hidden="true" />
                <span>
                  {lt.privacyNote}
                </span>
              </div>
            </form>
          </section>
        )}

        {loading && (
          <section aria-live="polite" aria-busy="true" className={styles.loadingCard}>
            <div className={styles.loadingOrbit}>
              <div className={styles.loadingSpinnerRing} aria-hidden="true" />
              <Heart size={26} aria-hidden="true" />
            </div>
            <h1 className={styles.loadingTitle}>{lt.loadingTitle}</h1>
            <p className={styles.loadingStatus}>{lt.loadingSteps[loadingStepIndex]}</p>
            <div className={styles.loadingStepsList} aria-hidden="true">
              {lt.loadingSteps.map((step, index) => (
                <span
                  key={step}
                  className={`${styles.loadingDot} ${
                    index <= loadingStepIndex ? styles.loadingDotActive : ""
                  }`}
                />
              ))}
            </div>
          </section>
        )}

        {showResult && resultData && submittedPair && (
          <div ref={resultsRef} className={styles.dossierWrapper}>
            {/* Hero Keepsake Poster */}
            <section aria-labelledby="lovetest-result-heading" className={styles.keepsakePoster}>
              <div className={styles.keepsakeInner}>
                <div className={styles.keepsakeLeft}>
                  <div className={styles.keepsakeNamesLine}>
                    <span>{submittedPair.p1}</span>
                    <Heart size={14} fill="#9E1943" strokeWidth={2.2} aria-hidden="true" />
                    <span>{submittedPair.p2}</span>
                  </div>

                  <h1
                    id="lovetest-result-heading"
                    ref={resultHeadingRef}
                    tabIndex={-1}
                    className={styles.keepsakeTitle}
                  >
                    {resultData.ratingText}
                  </h1>

                  <div
                    className={styles.keepsakeStarsRow}
                    aria-label={`${resultData.stars} / 5`}
                  >
                    {[1, 2, 3, 4, 5].map((starIndex) => (
                      <Star
                        key={starIndex}
                        size={19}
                        aria-hidden="true"
                        className={
                          starIndex <= resultData.stars ? styles.starFilled : styles.starEmpty
                        }
                      />
                    ))}
                  </div>

                  <p className={styles.keepsakeSummary}>{resultData.subText}</p>

                  <div className={styles.actionRow}>
                    <button
                      type="button"
                      onClick={handleCopyResults}
                      className={styles.btnLightPrimary}
                    >
                      {copied ? (
                        <Check size={16} aria-hidden="true" />
                      ) : (
                        <Copy size={16} aria-hidden="true" />
                      )}
                      {copied ? lt.copiedDossier : lt.copyReport}
                    </button>

                    <button
                      type="button"
                      onClick={handleShare}
                      className={styles.btnLightSecondary}
                    >
                      <Share2 size={16} aria-hidden="true" />
                      {lt.shareMatch}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className={styles.btnLightSecondary}
                    >
                      <RefreshCw size={16} aria-hidden="true" />
                      {lt.testAnother}
                    </button>
                  </div>
                </div>

                <div className={styles.scoreRingBox}>
                  <div className={styles.scoreSvgWrap}>
                    <svg
                      viewBox="0 0 152 152"
                      className={styles.scoreSvg}
                      aria-hidden="true"
                    >
                      <circle
                        cx="76"
                        cy="76"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="rgba(158, 25, 67, 0.12)"
                        strokeWidth="12"
                      />
                      <circle
                        cx="76"
                        cy="76"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="url(#loveRingGrad)"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={RING_CIRCUMFERENCE}
                        strokeDashoffset={ringOffset}
                        className={styles.scoreCircleProgress}
                      />
                      <defs>
                        <linearGradient id="loveRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#F66668" />
                          <stop offset="100%" stopColor="#9E1943" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className={styles.scoreNumberWrap}>
                      <span className={styles.scoreNumber}>
                        {resultData.score}
                        <span className={styles.scorePercent}>%</span>
                      </span>
                    </div>
                  </div>
                  <span className={styles.scoreCaption}>{lt.overallSynergy}</span>
                </div>
              </div>
            </section>

            {/* Asymmetric Two-Column Dossier Grid */}
            <div className={styles.asymmetricGrid}>
              {/* Left 7fr: Interactive Dimensions & Energies */}
              <section aria-labelledby="lovetest-metrics-heading" className={styles.glassPanel}>
                <div className={styles.panelHeader}>
                  <h3 id="lovetest-metrics-heading" className={styles.panelTitle}>
                    <Zap size={20} className={styles.panelTitleIcon} aria-hidden="true" />
                    {lt.chemistryProfile}
                  </h3>

                  <div role="tablist" aria-label={lt.chemistryProfile} className={styles.segmentedTabs}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={metricTab === "dimensions"}
                      onClick={() => {
                        playClickSound();
                        setMetricTab("dimensions");
                      }}
                      className={`${styles.segmentedBtn} ${
                        metricTab === "dimensions" ? styles.segmentedBtnActive : ""
                      }`}
                    >
                      {lt.dimensionsTab}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={metricTab === "energies"}
                      onClick={() => {
                        playClickSound();
                        setMetricTab("energies");
                      }}
                      className={`${styles.segmentedBtn} ${
                        metricTab === "energies" ? styles.segmentedBtnActive : ""
                      }`}
                    >
                      {lt.energiesTab}
                    </button>
                  </div>
                </div>

                <div
                  key={metricTab}
                  role="tabpanel"
                  aria-label={
                    metricTab === "dimensions"
                      ? lt.dimensionsTab
                      : lt.energiesTab
                  }
                  className={styles.meterList}
                >
                  {activeMeters.map((item) => (
                    <div key={item.label} className={styles.meterItem}>
                      <div className={styles.meterLabelRow}>
                        <span className={styles.meterName}>{item.label}</span>
                        <span className={styles.meterValue}>{item.value}%</span>
                      </div>
                      <div
                        className={styles.meterTrack}
                        role="progressbar"
                        aria-valuenow={item.value}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={item.label}
                      >
                        <div
                          className={`${styles.meterFill} ${
                            metricTab === "energies" ? styles.meterFillAlt : ""
                          }`}
                          style={
                            {
                              "--meter-ratio": item.value / 100,
                            } as React.CSSProperties
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Right 5fr: Bond Signature & Lucky Almanac */}
              <section aria-labelledby="lovetest-signature-heading" className={styles.glassPanel}>
                <div className={styles.panelHeader}>
                  <h3 id="lovetest-signature-heading" className={styles.panelTitle}>
                    <Flame size={20} className={styles.panelTitleIcon} aria-hidden="true" />
                    {lt.bondSignature}
                  </h3>
                </div>

                <div className={styles.signatureBlock}>
                  <div className={styles.signatureItem}>
                    <div className={styles.signatureKey}>{lt.signatureVibe}</div>
                    <div className={styles.signatureValue}>{resultData.vibe.name}</div>
                    <p className={styles.signatureDesc}>{resultData.vibe.description}</p>
                  </div>

                  <div className={styles.signatureItem}>
                    <div className={styles.signatureKey}>{lt.archetypeStatus}</div>
                    <div className={styles.signatureValue}>{resultData.status.name}</div>
                    <p className={styles.signatureDesc}>{resultData.status.description}</p>
                  </div>

                  <div className={styles.almanacGrid}>
                    <div className={styles.almanacCell} title={resultData.color.description}>
                      <span className={styles.almanacLabel}>{lt.hue}</span>
                      <span className={styles.almanacValue}>
                        <span
                          className={styles.colorSwatch}
                          style={{ backgroundColor: resultData.color.hex }}
                          aria-hidden="true"
                        />
                        {resultData.color.name.split(" ")[0]}
                      </span>
                    </div>

                    <div className={styles.almanacCell} title={resultData.day.description}>
                      <span className={styles.almanacLabel}>{lt.powerDay}</span>
                      <span className={styles.almanacValue}>{resultData.day.name}</span>
                    </div>

                    <div className={styles.almanacCell} title={resultData.symbol.description}>
                      <span className={styles.almanacLabel}>{lt.totem}</span>
                      <span className={styles.almanacValue}>{resultData.symbol.name}</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Celestial Chart Strip */}
            <section aria-labelledby="lovetest-astrology-heading" className={styles.glassPanel}>
              <div className={styles.panelHeader}>
                <h3 id="lovetest-astrology-heading" className={styles.panelTitle}>
                  <Compass size={20} className={styles.panelTitleIcon} aria-hidden="true" />
                  {lt.celestialTrio}
                </h3>
              </div>

              <div className={styles.astrologyStrip}>
                <article className={styles.astrologyCol}>
                  <div className={styles.astrologyTag}>
                    <Sun size={14} aria-hidden="true" />
                    {lt.sunAlignment}
                  </div>
                  <h4 className={styles.astrologySign}>{resultData.sunSign.sign}</h4>
                  <p className={styles.astrologyCopy}>{resultData.sunSign.description}</p>
                </article>

                <article className={styles.astrologyCol}>
                  <div className={styles.astrologyTag}>
                    <Moon size={14} aria-hidden="true" />
                    {lt.moonResonance}
                  </div>
                  <h4 className={styles.astrologySign}>{resultData.moonSign.sign}</h4>
                  <p className={styles.astrologyCopy}>{resultData.moonSign.description}</p>
                </article>

                <article className={styles.astrologyCol}>
                  <div className={styles.astrologyTag}>
                    <Compass size={14} aria-hidden="true" />
                    {lt.risingPull}
                  </div>
                  <h4 className={styles.astrologySign}>{resultData.risingSign.sign}</h4>
                  <p className={styles.astrologyCopy}>{resultData.risingSign.description}</p>
                </article>
              </div>
            </section>

            {/* Horizons & 10-Year Forecast */}
            <section aria-labelledby="lovetest-horizon-heading" className={styles.glassPanel}>
              <div className={styles.panelHeader}>
                <h3 id="lovetest-horizon-heading" className={styles.panelTitle}>
                  <Calendar size={20} className={styles.panelTitleIcon} aria-hidden="true" />
                  {lt.sharedHorizons}
                </h3>
              </div>

              <div className={styles.horizonLayout}>
                <div className={styles.sparkList}>
                  <div className={`${styles.sparkItem} ${styles.sparkItemWide}`}>
                    <div className={styles.sparkMeta}>
                      <Calendar size={14} aria-hidden="true" />
                      {lt.marriageHorizon}
                    </div>
                    <h4 className={styles.sparkTitle}>{lt.estimatedMilestone}: {resultData.marriageTimeline}</h4>
                    <p className={styles.sparkDesc}>
                      {lt.horizonDesc}
                    </p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <Flame size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                      {lt.firstSparkSetting}
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.firstMeeting.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.firstMeeting.description}</p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <MapPin size={14} aria-hidden="true" />
                      {lt.idealEscapeVenue}
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.perfectLocation.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.perfectLocation.description}</p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <Flame size={14} aria-hidden="true" />
                      {lt.dateRitual}
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.perfectIdea.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.perfectIdea.description}</p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <Heart size={14} aria-hidden="true" />
                      {lt.commonThread}
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.commonInterest.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.commonInterest.description}</p>
                  </div>
                </div>

                <aside aria-label={lt.decadeForecast} className={styles.timelineBox}>
                  <h4 className={styles.timelineHeading}>
                    <Clock
                      size={16}
                      style={{ display: "inline", marginRight: 8, color: "#FF9AA2" }}
                      aria-hidden="true"
                    />
                    {lt.decadeForecast}
                  </h4>

                  <div className={styles.timelineRail}>
                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>{lt.year1}</div>
                      <p className={styles.timelineCopy}>{resultData.forecast.oneYear}</p>
                    </div>

                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>{lt.year3}</div>
                      <p className={styles.timelineCopy}>{resultData.forecast.threeYears}</p>
                    </div>

                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>{lt.year5}</div>
                      <p className={styles.timelineCopy}>{resultData.forecast.fiveYears}</p>
                    </div>

                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>{lt.year10}</div>
                      <p className={styles.timelineCopy}>{resultData.forecast.tenYears}</p>
                    </div>
                  </div>
                </aside>
              </div>
            </section>
          </div>
        )}

        {/* Editorial Guide / SEO Content */}
        <section aria-labelledby="lovetest-guide-heading" className={styles.guideSection}>
          <h2 id="lovetest-guide-heading" className={styles.guideTitle}>
            {lt.guideTitle}
          </h2>
          <div className={styles.guideGrid}>
            <div>
              <h3 className={styles.guideBlockTitle}>{lt.guideBlock1Title}</h3>
              <p className={styles.guideParagraph}>
                {lt.guideBlock1Text}
              </p>
            </div>
            <div>
              <h3 className={styles.guideBlockTitle}>{lt.guideBlock2Title}</h3>
              <p className={styles.guideParagraph}>
                {lt.guideBlock2Text}
              </p>
            </div>
          </div>
        </section>
      </div>

      <CopiedToast
        visible={copied}
        onHide={hideToast}
        message={lt.copiedToast}
      />
    </PageLayout>
  );
}
