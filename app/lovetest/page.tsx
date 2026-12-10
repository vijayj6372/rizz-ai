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
import { playClickSound } from "@/lib/sound";
import {
  COMMON_INTERESTS,
  FIRST_MEETING_IDEAS,
  FUTURE_FORECASTS,
  LOVE_COLORS,
  LOVE_DAYS,
  LOVE_STATUSES,
  LOVE_SYMBOLS,
  LOVE_VIBES,
  MARRIAGE_TIMELINES,
  MOON_SIGNS,
  PERFECT_DATE_IDEAS,
  PERFECT_DATE_LOCATIONS,
  RISING_SIGNS,
  SUN_SIGNS,
} from "@/data/loveTestData";
import styles from "./LoveTest.module.css";

// Deterministic hash based on characters of the combined names
function calculateLoveResult(name1: string, name2: string) {
  const n1 = name1.trim().toLowerCase();
  const n2 = name2.trim().toLowerCase();

  // Sort to ensure Priya + Vijay equals Vijay + Priya
  const combined = [n1, n2].sort().join("+");

  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0; // Convert to 32-bit integer
  }
  hash = Math.abs(hash);

  // Scale score to 45% - 99%
  const score = 45 + (hash % 55);

  let stars = 3;
  let ratingText = "Good Compatibility";
  let subText = "You two have a solid foundation, with strong chemistry and potential!";

  if (score < 55) {
    stars = 2;
    ratingText = "Average Compatibility";
    subText = "A couple with potential, but you'll need work and patience to align your worlds.";
  } else if (score < 75) {
    stars = 3;
    ratingText = "Good Compatibility";
    subText = "Great vibe! You share deep trust and standard alignment on core dreams.";
  } else if (score < 90) {
    stars = 4;
    ratingText = "Very High Compatibility";
    subText = "Your love is amazing! Exceptional emotional bond and shared sparks.";
  } else {
    stars = 5;
    ratingText = "Outstanding Compatibility";
    subText = "Absolute soulmates! Written in the stars, pure alignment in every universe.";
  }

  // Derive selection indexes
  const vibeIndex = hash % LOVE_VIBES.length;
  const statusIndex = (hash >> 1) % LOVE_STATUSES.length;
  const colorIndex = (hash >> 2) % LOVE_COLORS.length;
  const dayIndex = (hash >> 3) % LOVE_DAYS.length;
  const symbolIndex = (hash >> 4) % LOVE_SYMBOLS.length;

  const sunIndex = (hash >> 5) % SUN_SIGNS.length;
  const moonIndex = (hash >> 6) % MOON_SIGNS.length;
  const risingIndex = (hash >> 7) % RISING_SIGNS.length;

  const meetingIndex = (hash >> 8) % FIRST_MEETING_IDEAS.length;
  const marriageIndex = (hash >> 9) % MARRIAGE_TIMELINES.length;
  const dateLocationIndex = (hash >> 10) % PERFECT_DATE_LOCATIONS.length;
  const dateIdeaIndex = (hash >> 11) % PERFECT_DATE_IDEAS.length;
  const commonInterestIndex = (hash >> 12) % COMMON_INTERESTS.length;

  const forecastIndex = (hash >> 13) % FUTURE_FORECASTS.length;

  // Dimension percentages (Intimacy, Trust, Love, Long Term)
  const intimacy = 40 + ((hash >> 14) % 59);
  const trust = 50 + ((hash >> 15) % 49);
  const love = 40 + ((hash >> 16) % 59);
  const longTerm = 45 + ((hash >> 17) % 54);

  // Energy percentages
  const spiritual = 40 + ((hash >> 18) % 59);
  const intellectual = 40 + ((hash >> 19) % 59);
  const behavior = 45 + ((hash >> 20) % 54);
  const karmic = 50 + ((hash >> 21) % 49);

  return {
    score,
    stars,
    ratingText,
    subText,
    vibe: LOVE_VIBES[vibeIndex],
    status: LOVE_STATUSES[statusIndex],
    color: LOVE_COLORS[colorIndex],
    day: LOVE_DAYS[dayIndex],
    symbol: LOVE_SYMBOLS[symbolIndex],
    sunSign: SUN_SIGNS[sunIndex],
    moonSign: MOON_SIGNS[moonIndex],
    risingSign: RISING_SIGNS[risingIndex],
    firstMeeting: FIRST_MEETING_IDEAS[meetingIndex],
    marriageTimeline: MARRIAGE_TIMELINES[marriageIndex],
    perfectLocation: PERFECT_DATE_LOCATIONS[dateLocationIndex],
    perfectIdea: PERFECT_DATE_IDEAS[dateIdeaIndex],
    commonInterest: COMMON_INTERESTS[commonInterestIndex],
    forecast: FUTURE_FORECASTS[forecastIndex],
    dimensions: { intimacy, trust, love, longTerm },
    energies: { spiritual, intellectual, behavior, karmic },
  };
}

type LoveResult = ReturnType<typeof calculateLoveResult>;
type MetricTab = "dimensions" | "energies";

const LOADING_STEPS = [
  "Mapping name harmonics and vowel cadence",
  "Aligning sun, moon, and rising synastry",
  "Balancing emotional trust and chemistry",
  "Composing your compatibility dossier",
];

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

  const runCompatibilityCheck = useCallback(
    (rawOne: string, rawTwo: string) => {
      const trimmedOne = rawOne.trim();
      const trimmedTwo = rawTwo.trim();
      const nextErrors: { name1?: string; name2?: string } = {};

      if (!trimmedOne) {
        nextErrors.name1 = "Enter the first partner's name.";
      }
      if (!trimmedTwo) {
        nextErrors.name2 = "Enter the second partner's name.";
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
        if (step < LOADING_STEPS.length) {
          setLoadingStepIndex(step);
        }
      }, stepIntervalMs);

      timeoutRef.current = setTimeout(() => {
        clearPendingTimers();
        const computed = calculateLoveResult(trimmedOne, trimmedTwo);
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
    [clearPendingTimers]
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
      `Love Compatibility Dossier — ${submittedPair.p1} & ${submittedPair.p2}`,
      `Compatibility Score: ${resultData.score}% (${resultData.stars}/5 Stars — ${resultData.ratingText})`,
      `Bond Vibe: ${resultData.vibe.name}`,
      `Relationship Status: ${resultData.status.name}`,
      `Lucky Color & Day: ${resultData.color.name} · ${resultData.day.name}`,
      `Spirit Symbol: ${resultData.symbol.name}`,
      `Marriage Horizon: ${resultData.marriageTimeline}`,
      `Explore yours on Rizz AI.`,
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

    const shareText = `Compatibility score for ${submittedPair.p1} & ${submittedPair.p2} is ${resultData.score}% (${resultData.ratingText}). Check your match on Rizz AI.`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${submittedPair.p1} & ${submittedPair.p2} — Rizz AI Love Test`,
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
      router.push("/");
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
            { label: "Intimacy & Closeness", value: resultData.dimensions.intimacy },
            { label: "Mutual Trust", value: resultData.dimensions.trust },
            { label: "Romantic Affection", value: resultData.dimensions.love },
            { label: "Long-Term Stability", value: resultData.dimensions.longTerm },
          ]
        : [
            { label: "Spiritual Alignment", value: resultData.energies.spiritual },
            { label: "Intellectual Resonance", value: resultData.energies.intellectual },
            { label: "Daily Chemistry", value: resultData.energies.behavior },
            { label: "Karmic Magnetism", value: resultData.energies.karmic },
          ];

  return (
    <PageLayout variant="dark">
      <div className={styles.pageShell}>
        <div className={styles.topBackRow}>
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className={styles.backIconBtn}
          >
            <ChevronLeft size={22} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
        {!loading && !showResult && (
          <section aria-labelledby="lovetest-composer-title" className={styles.composerSection}>
            <header className={styles.composerHeader}>
              <h2 id="lovetest-composer-title" className={styles.composerHeadline}>
                Measure your{" "}
                <span className={styles.composerHeadlineAccent}>written chemistry</span>
              </h2>
              <p className={styles.composerLead}>
                Enter two names to read your symmetric compatibility dossier, emotional
                dimensions, lucky almanac, and shared horizon timeline.
              </p>
            </header>

            <form onSubmit={handleCalculate} noValidate className={styles.composerCard}>
              <div className={styles.inputPairRow}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="love-name-1" className={styles.fieldLabel}>
                    <User size={15} className={styles.fieldLabelIcon} aria-hidden="true" />
                    Partner One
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
                      placeholder="First name"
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
                    aria-label="Swap partner names"
                    title="Swap names"
                    className={styles.swapBtn}
                  >
                    <ArrowLeftRight size={17} aria-hidden="true" />
                  </button>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="love-name-2" className={styles.fieldLabel}>
                    <User size={15} className={styles.fieldLabelIcon} aria-hidden="true" />
                    Partner Two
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
                      placeholder="Crush or partner name"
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
                  Reveal Compatibility Dossier
                </button>

                <div className={styles.presetRow}>
                  <span className={styles.presetLabel}>Quick preview:</span>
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
                  Computed locally in your browser — identical pairs always produce the same
                  symmetric reading.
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
            <h2 className={styles.loadingTitle}>Synthesizing your match</h2>
            <p className={styles.loadingStatus}>{LOADING_STEPS[loadingStepIndex]}</p>
            <div className={styles.loadingStepsList} aria-hidden="true">
              {LOADING_STEPS.map((step, index) => (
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

                  <h2
                    id="lovetest-result-heading"
                    ref={resultHeadingRef}
                    tabIndex={-1}
                    className={styles.keepsakeTitle}
                  >
                    {resultData.ratingText}
                  </h2>

                  <div
                    className={styles.keepsakeStarsRow}
                    aria-label={`${resultData.stars} out of 5 stars`}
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
                      {copied ? "Copied Dossier" : "Copy Report"}
                    </button>

                    <button
                      type="button"
                      onClick={handleShare}
                      className={styles.btnLightSecondary}
                    >
                      <Share2 size={16} aria-hidden="true" />
                      Share Match
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className={styles.btnLightSecondary}
                    >
                      <RefreshCw size={16} aria-hidden="true" />
                      Test Another Pair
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
                  <span className={styles.scoreCaption}>Overall Synergy</span>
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
                    Chemistry Profile
                  </h3>

                  <div role="tablist" aria-label="Chemistry breakdown" className={styles.segmentedTabs}>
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
                      Dimensions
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
                      Cosmic Energies
                    </button>
                  </div>
                </div>

                <div
                  key={metricTab}
                  role="tabpanel"
                  aria-label={
                    metricTab === "dimensions"
                      ? "Compatibility Dimensions"
                      : "Cosmic Energy Alignment"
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
                    Bond Signature
                  </h3>
                </div>

                <div className={styles.signatureBlock}>
                  <div className={styles.signatureItem}>
                    <div className={styles.signatureKey}>Signature Vibe</div>
                    <div className={styles.signatureValue}>{resultData.vibe.name}</div>
                    <p className={styles.signatureDesc}>{resultData.vibe.description}</p>
                  </div>

                  <div className={styles.signatureItem}>
                    <div className={styles.signatureKey}>Archetype Status</div>
                    <div className={styles.signatureValue}>{resultData.status.name}</div>
                    <p className={styles.signatureDesc}>{resultData.status.description}</p>
                  </div>

                  <div className={styles.almanacGrid}>
                    <div className={styles.almanacCell} title={resultData.color.description}>
                      <span className={styles.almanacLabel}>Hue</span>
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
                      <span className={styles.almanacLabel}>Power Day</span>
                      <span className={styles.almanacValue}>{resultData.day.name}</span>
                    </div>

                    <div className={styles.almanacCell} title={resultData.symbol.description}>
                      <span className={styles.almanacLabel}>Totem</span>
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
                  Celestial Synastry Trio
                </h3>
              </div>

              <div className={styles.astrologyStrip}>
                <article className={styles.astrologyCol}>
                  <div className={styles.astrologyTag}>
                    <Sun size={14} aria-hidden="true" />
                    Sun Alignment
                  </div>
                  <h4 className={styles.astrologySign}>{resultData.sunSign.sign}</h4>
                  <p className={styles.astrologyCopy}>{resultData.sunSign.description}</p>
                </article>

                <article className={styles.astrologyCol}>
                  <div className={styles.astrologyTag}>
                    <Moon size={14} aria-hidden="true" />
                    Moon Resonance
                  </div>
                  <h4 className={styles.astrologySign}>{resultData.moonSign.sign}</h4>
                  <p className={styles.astrologyCopy}>{resultData.moonSign.description}</p>
                </article>

                <article className={styles.astrologyCol}>
                  <div className={styles.astrologyTag}>
                    <Compass size={14} aria-hidden="true" />
                    Rising Pull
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
                  Shared Horizons &amp; 10-Year Arc
                </h3>
              </div>

              <div className={styles.horizonLayout}>
                <div className={styles.sparkList}>
                  <div className={`${styles.sparkItem} ${styles.sparkItemWide}`}>
                    <div className={styles.sparkMeta}>
                      <Calendar size={14} aria-hidden="true" />
                      Marriage Horizon
                    </div>
                    <h4 className={styles.sparkTitle}>Estimated Milestone: {resultData.marriageTimeline}</h4>
                    <p className={styles.sparkDesc}>
                      Projected natural cadence toward deep long-term commitment based on your
                      combined trust and stability indexes.
                    </p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <Flame size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                      First Spark Setting
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.firstMeeting.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.firstMeeting.description}</p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <MapPin size={14} aria-hidden="true" />
                      Ideal Escape Venue
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.perfectLocation.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.perfectLocation.description}</p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <Flame size={14} aria-hidden="true" />
                      Date Ritual
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.perfectIdea.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.perfectIdea.description}</p>
                  </div>

                  <div className={styles.sparkItem}>
                    <div className={styles.sparkMeta}>
                      <Heart size={14} aria-hidden="true" />
                      Common Thread
                    </div>
                    <h4 className={styles.sparkTitle}>{resultData.commonInterest.title}</h4>
                    <p className={styles.sparkDesc}>{resultData.commonInterest.description}</p>
                  </div>
                </div>

                <aside aria-label="Relationship Forecast Timeline" className={styles.timelineBox}>
                  <h4 className={styles.timelineHeading}>
                    <Clock
                      size={16}
                      style={{ display: "inline", marginRight: 8, color: "#FF9AA2" }}
                      aria-hidden="true"
                    />
                    Decade Forecast
                  </h4>

                  <div className={styles.timelineRail}>
                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>Year 1 — Discovery</div>
                      <p className={styles.timelineCopy}>{resultData.forecast.oneYear}</p>
                    </div>

                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>Year 3 — Foundation</div>
                      <p className={styles.timelineCopy}>{resultData.forecast.threeYears}</p>
                    </div>

                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>Year 5 — Expansion</div>
                      <p className={styles.timelineCopy}>{resultData.forecast.fiveYears}</p>
                    </div>

                    <div className={styles.timelineNode}>
                      <span className={styles.timelineDot} aria-hidden="true" />
                      <div className={styles.timelineYear}>Year 10 — Legacy</div>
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
            Love Test by Name &amp; Compatibility Calculator
          </h2>
          <div className={styles.guideGrid}>
            <div>
              <h3 className={styles.guideBlockTitle}>How the Name Compatibility Quiz Works</h3>
              <p className={styles.guideParagraph}>
                Discover your <strong>love match test</strong> score and{" "}
                <strong>name compatibility quiz</strong> breakdown. Our symmetric love meter combines
                both names in order-independent form so swapping partners always produces the exact
                same reading across emotional trust, intimacy, and long-term alignment.
              </p>
            </div>
            <div>
              <h3 className={styles.guideBlockTitle}>Astrology, Vibes &amp; Relationship Horizon</h3>
              <p className={styles.guideParagraph}>
                Beyond a single love calculator percentage, each reading maps sun, moon, and rising
                tendencies alongside practical date inspirations, a lucky almanac color and day, and
                a decade horizon forecast to spark fun conversations with someone special.
              </p>
            </div>
          </div>
        </section>
      </div>

      <CopiedToast
        visible={copied}
        onHide={hideToast}
        message="Love report copied to clipboard"
      />
    </PageLayout>
  );
}
