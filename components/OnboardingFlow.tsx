"use client";

import React, { useState, useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  BarChart3,
  BatteryCharging,
  Clock,
  Compass,
  Flame,
  Globe,
  Heart,
  Lock,
  MessageCircle,
  Shield,
  Smartphone,
  Wand2,
  Target,
  TrendingUp,
  User,
  Users,
  Zap,
} from "lucide-react";
import { useLanguage, LanguageCode } from "@/context/LanguageContext";
import { CountryFlag } from "./CountryFlag";

const OPTION_KEYS = ["A", "B", "C", "D", "E", "F"];

interface OnboardingFlowProps {
  onComplete: () => void;
}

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

const INSIGHT_ICONS: Array<{ i1: LucideIcon; i2: LucideIcon }> = [
  { i1: BatteryCharging, i2: Users },
  { i1: Zap, i2: Wand2 },
  { i1: Compass, i2: MessageCircle },
  { i1: Flame, i2: Shield },
];

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [userName, setUserName] = useState("");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { language, setLanguage, messages } = useLanguage();
  const qMessages = messages.home.quiz;
  const om = qMessages.onboardingModal;
  const localizedQuizQuestions = qMessages.questions.map((item, idx) => ({
    Icon: QUESTION_ICONS[idx] ?? User,
    title: item.title,
    desc: item.desc,
    options: item.options?.map((text) => ({ text })),
    isNameInput: item.isNameInput,
  }));
  const localizedPersonalities = qMessages.personalities.map((p, idx) => ({
    ...p,
    insight1: {
      Icon: INSIGHT_ICONS[idx]?.i1 ?? BatteryCharging,
      title: p.insight1Title,
      desc: p.insight1Desc,
    },
    insight2: {
      Icon: INSIGHT_ICONS[idx]?.i2 ?? Heart,
      title: p.insight2Title,
      desc: p.insight2Desc,
    },
  }));
  const modalLanguages: Array<{
    code: LanguageCode;
    name: string;
    nativeName: string;
    countryCode: "us" | "es" | "de" | "fr" | "br" | "it" | "ru" | "cn" | "jp" | "in";
  }> = [
    { code: "en", name: "English", nativeName: "English", countryCode: "us" },
    { code: "es", name: "Spanish", nativeName: "Español", countryCode: "es" },
    { code: "de", name: "German", nativeName: "Deutsch", countryCode: "de" },
    { code: "fr", name: "French", nativeName: "Français", countryCode: "fr" },
    { code: "pt-BR", name: "Portuguese", nativeName: "Português", countryCode: "br" },
    { code: "it", name: "Italian", nativeName: "Italiano", countryCode: "it" },
    { code: "ru", name: "Russian", nativeName: "Русский", countryCode: "ru" },
    { code: "zh-CN", name: "Simplified Chinese", nativeName: "中文", countryCode: "cn" },
    { code: "ja", name: "Japanese", nativeName: "日本語", countryCode: "jp" },
    { code: "en-IN-x-hinglish", name: "Hinglish", nativeName: "Hinglish", countryCode: "in" },
  ];
  const txt = {
    ...om,
    stepOf: (curr: number, total: number) =>
      om.stepOf.replace("{curr}", String(curr)).replace("{total}", String(total)),
    whatWeLearned: qMessages.whatWeLearned,
    yourSuperpower: qMessages.coreStrengthTag,
    yourGrowthEdge: qMessages.growthEdgeTag,
    moreInsights: qMessages.revealBonusBtn,
    tapToOpen: om.btnOpenFree,
    rapidGrowthTitle: qMessages.rapidGrowthTitle,
    rapidGrowthDesc: qMessages.rapidGrowthDesc,
    contextOptTitle: qMessages.contextFramingTitle,
    contextOptDesc: qMessages.contextFramingDesc,
    toastInsightsRevealed: qMessages.bonusToast,
  };

  const [showCelebration, setShowCelebration] = useState(false);
  const [insightsRevealed, setInsightsRevealed] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    if (currentStep === 11) {
      setShowCelebration(true);

      const canvas = document.createElement("canvas");
      canvas.style.position = "fixed";
      canvas.style.inset = "0";
      canvas.style.width = "100vw";
      canvas.style.height = "100dvh";
      canvas.style.pointerEvents = "none";
      canvas.style.zIndex = "9999";
      document.body.appendChild(canvas);
      canvasRef.current = canvas;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      const onResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      };
      window.addEventListener("resize", onResize);

      const colors = ["#c4b5fd", "#e8b4f8", "#ddd6fe", "#a78bfa", "#ffb3ba", "#baffc9", "#bae1ff"];
      const confettiCount = 130;
      const pieces: Array<{
        x: number;
        y: number;
        size: number;
        color: string;
        speed: number;
        rotation: number;
        rotationSpeed: number;
        oscillationSpeed: number;
        oscillationOffset: number;
      }> = [];

      for (let i = 0; i < confettiCount; i++) {
        pieces.push({
          x: Math.random() * width,
          y: Math.random() * -height - 20,
          size: Math.random() * 8 + 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          speed: Math.random() * 3 + 4,
          rotation: Math.random() * 360,
          rotationSpeed: Math.random() * 4 - 2,
          oscillationSpeed: Math.random() * 0.03 + 0.01,
          oscillationOffset: Math.random() * 100,
        });
      }

      let animationId: number;
      const animate = () => {
        ctx.clearRect(0, 0, width, height);
        pieces.forEach((p) => {
          p.y += p.speed;
          p.rotation += p.rotationSpeed;
          p.x += Math.sin(p.oscillationOffset) * 0.5;
          p.oscillationOffset += p.oscillationSpeed;

          if (p.y > height) {
            p.y = -20;
            p.x = Math.random() * width;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        });
        animationId = requestAnimationFrame(animate);
      };

      animate();

      const timer = setTimeout(() => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", onResize);
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }, 5000);

      return () => {
        clearTimeout(timer);
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", onResize);
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      };
    }
  }, [currentStep]);

  const selectOption = (optIdx: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    setQuizAnswers((prev) => ({ ...prev, [currentStep]: optIdx }));

    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
      setIsTransitioning(false);
    }, 250);
  };

  const handleNameSubmit = () => {
    if (!userName.trim()) return;
    setCurrentStep(10);
  };

  const handleLanguageSelect = (code: LanguageCode) => {
    setLanguage(code);
    setTimeout(() => {
      setCurrentStep(11);
    }, 250);
  };

  const handleFinishOnboarding = () => {
    try {
      localStorage.setItem("rizz_onboarded", "true");
      if (userName) {
        localStorage.setItem("rizz_user_name", userName);
      }
    } catch {
      // Ignore storage errors
    }
    onComplete();
  };

  const getPersonalityProfile = () => {
    let index = 0;
    if (quizAnswers[2] === 0) index = 1;
    else if (quizAnswers[2] === 3) index = 2;
    else if (quizAnswers[0] === 4) index = 3;
    return localizedPersonalities[index] || localizedPersonalities[0];
  };

  const renderToast = () => (
    toastMessage ? (
      <div
        style={{
          position: "fixed",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#1F1A3A",
          color: "#FFFFFF",
          padding: "12px 24px",
          borderRadius: 999,
          fontSize: 14,
          fontWeight: 600,
          boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          zIndex: 10000,
          animation: "fadeInUp 0.3s ease",
          maxWidth: "90vw",
          textAlign: "center",
        }}
      >
        {toastMessage}
      </div>
    ) : null
  );

  // ─────────────────────────────────────────
  // STEP 11: RESULTS PAGE (result.html)
  // ─────────────────────────────────────────
  if (currentStep === 11) {
    const profile = getPersonalityProfile();

    return (
      <div className="result-page-wrapper" style={{ minHeight: "100dvh", background: "#0a0a0a", color: "#ffffff", paddingBottom: 40 }}>
        {renderToast()}

        {/* Celebration Modal */}
        {showCelebration && (
          <div
            className="modal-overlay"
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
              padding: 20,
              animation: "fadeIn 0.3s ease",
            }}
          >
            <div
              className="modal-box"
              style={{
                background: "#141414",
                border: "1px solid rgba(196, 181, 253, 0.3)",
                borderRadius: 24,
                padding: "32px 24px",
                maxWidth: 400,
                width: "100%",
                textAlign: "center",
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, borderRadius: 20, background: "rgba(196, 181, 253, 0.14)", margin: "0 auto 16px" }}>
                <Award size={36} color="#c4b5fd" aria-hidden="true" />
              </div>
              <h3
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  marginBottom: 12,
                  background: "linear-gradient(135deg, #c4b5fd 0%, #e8b4f8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {txt.luckyTitle}
              </h3>
              <p style={{ fontSize: 15, color: "#e8e8e8", lineHeight: 1.6, marginBottom: 24 }}>
                {txt.luckyDesc}
              </p>
              <button
                onClick={() => setShowCelebration(false)}
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  background: "linear-gradient(135deg, #e8d5f5 0%, #c4b5fd 40%, #ddd6fe 100%)",
                  color: "#1a1a1a",
                  border: "none",
                  borderRadius: 999,
                  fontSize: 16,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {txt.btnLetsGo}
              </button>
            </div>
          </div>
        )}

        <div className="result-container animate-fade-in-up" style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px", textAlign: "center" }}>
          {/* Header Crystal Ball */}
          <div className="crystal-ball-wrapper" style={{ position: "relative", display: "inline-block", marginBottom: 24 }}>
            <div className="crystal-ball-glow" style={{ position: "absolute", inset: -20, background: "radial-gradient(circle, rgba(196, 181, 253, 0.25) 0%, transparent 70%)", borderRadius: "50%" }} />
            <div className="crystal-ball" style={{ width: 90, height: 90, background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}>
              <Compass size={38} color="#c4b5fd" aria-hidden="true" />
            </div>
          </div>

          <h1 className="result-title" style={{ fontFamily: "DM Serif Display, serif", fontSize: "clamp(28px, 6vw, 48px)", fontWeight: 400, marginBottom: 20, lineHeight: 1.2 }}>
            {userName ? `${userName}, ` : ""}
            <span className="accent-text" style={{ background: "linear-gradient(135deg, #c4b5fd 0%, #e8b4f8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {profile.title}
            </span>
          </h1>

          <p className="result-desc" style={{ fontSize: 15, color: "#999999", lineHeight: 1.7, maxWidth: 580, margin: "0 auto 32px" }}>
            {profile.desc}
          </p>

          {/* Primary Action Button */}
          <div style={{ display: "flex", justifyContent: "center", width: "100%", marginBottom: 16 }}>
            <button
              className="action-plan-btn"
              onClick={handleFinishOnboarding}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                padding: "18px 40px",
                background: "linear-gradient(135deg, #e8d5f5 0%, #c4b5fd 40%, #ddd6fe 100%)",
                color: "#1a1a1a",
                border: "none",
                borderRadius: 9999,
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 6px 28px rgba(196, 181, 253, 0.4)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                maxWidth: "100%",
              }}
            >
              {txt.btnActionPlan}
            </button>
          </div>

          <div className="lucky-banner" style={{ fontSize: 13, fontWeight: 600, color: "#e8b4f8", marginTop: 12, marginBottom: 40, letterSpacing: 0.5 }}>
            {txt.luckyBanner}
          </div>

          {/* What We Learned Section */}
          <h2 className="section-header" style={{ fontFamily: "DM Serif Display, serif", fontSize: 26, margin: "48px 0 24px", textAlign: "center" }}>
            {txt.whatWeLearned}
          </h2>

          <div className="insights-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 16, textAlign: "left" }}>
            <div className="insight-card" style={{ background: "#141414", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: 16, padding: 24 }}>
              <profile.insight1.Icon size={26} color="#c4b5fd" style={{ marginBottom: 12, display: "block" }} aria-hidden="true" />
              <h3 className="insight-title" style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "#ffffff" }}>{profile.insight1.title}</h3>
              <p className="insight-desc" style={{ fontSize: 13, color: "#999999", lineHeight: 1.5 }}>{profile.insight1.desc}</p>
            </div>

            <div className="insight-card" style={{ background: "#141414", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: 16, padding: 24 }}>
              <profile.insight2.Icon size={26} color="#e8b4f8" style={{ marginBottom: 12, display: "block" }} aria-hidden="true" />
              <h3 className="insight-title" style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "#ffffff" }}>{profile.insight2.title}</h3>
              <p className="insight-desc" style={{ fontSize: 13, color: "#999999", lineHeight: 1.5 }}>{profile.insight2.desc}</p>
            </div>

            {!insightsRevealed ? (
              <div
                className="lock-card insight-card"
                onClick={() => {
                  setInsightsRevealed(true);
                  showToast(txt.toastInsightsRevealed);
                }}
                style={{
                  background: "rgba(255, 255, 255, 0.01)",
                  border: "1.5px dashed rgba(255, 255, 255, 0.1)",
                  borderRadius: 16,
                  padding: "32px 24px",
                  textAlign: "center",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "inline-flex", justifyContent: "center", color: "#c4b5fd", marginBottom: 10 }}>
                  <Lock size={24} aria-hidden="true" />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#c4b5fd" }}>{txt.moreInsights}</div>
                <div style={{ fontSize: 11, color: "#666666", marginTop: 4 }}>{txt.tapToOpen}</div>
              </div>
            ) : (
              <>
                <div className="insight-card animate-fade-in-up" style={{ background: "#141414", border: "1px solid rgba(196, 181, 253, 0.3)", borderRadius: 16, padding: 24, textAlign: "left" }}>
                  <TrendingUp size={26} color="#c4b5fd" style={{ marginBottom: 12, display: "block" }} aria-hidden="true" />
                  <h3 className="insight-title" style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "#ffffff" }}>{txt.rapidGrowthTitle}</h3>
                  <p className="insight-desc" style={{ fontSize: 13, color: "#999999", lineHeight: 1.5 }}>{txt.rapidGrowthDesc}</p>
                </div>
                <div className="insight-card animate-fade-in-up" style={{ background: "#141414", border: "1px solid rgba(196, 181, 253, 0.3)", borderRadius: 16, padding: 24, textAlign: "left" }}>
                  <Target size={26} color="#e8b4f8" style={{ marginBottom: 12, display: "block" }} aria-hidden="true" />
                  <h3 className="insight-title" style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: "#ffffff" }}>{txt.contextOptTitle}</h3>
                  <p className="insight-desc" style={{ fontSize: 13, color: "#999999", lineHeight: 1.5 }}>{txt.contextOptDesc}</p>
                </div>
              </>
            )}
          </div>

          {/* Superpower Card */}
          <div className="superpower-card" style={{ background: "#141414", border: "1.5px solid rgba(16, 185, 129, 0.2)", borderRadius: 16, padding: 24, display: "flex", alignItems: "flex-start", gap: 18, textAlign: "left", marginBottom: 16 }}>
            <Heart size={30} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#10b981", letterSpacing: 1, marginBottom: 4 }}>{txt.yourSuperpower}</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6, color: "#ffffff" }}>{profile.superpowerTitle}</h3>
              <p style={{ fontSize: 13.5, color: "#999999", lineHeight: 1.5 }}>{profile.superpowerDesc}</p>
            </div>
          </div>

          {/* Growth Edge Card */}
          <div className="growth-card" style={{ background: "#141414", border: "1.5px solid rgba(239, 68, 68, 0.15)", borderRadius: 16, padding: 24, display: "flex", alignItems: "flex-start", gap: 18, textAlign: "left", marginBottom: 40 }}>
            <Flame size={30} color="#ef4444" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#ef4444", letterSpacing: 1, marginBottom: 4 }}>{txt.yourGrowthEdge}</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6, color: "#ffffff" }}>{profile.growthTitle}</h3>
              <p style={{ fontSize: 13.5, color: "#999999", lineHeight: 1.5 }}>{profile.growthDesc}</p>
              <button
                onClick={() => showToast(txt.toastGrowthRevealed)}
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 999,
                  padding: "10px 20px",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#c4b5fd",
                  cursor: "pointer",
                  marginTop: 12,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {txt.btnOpenGrowth}
              </button>
            </div>
          </div>

          {/* Plan Includes Section */}
          <h2 className="section-header" style={{ fontFamily: "DM Serif Display, serif", fontSize: 26, margin: "48px 0 24px", textAlign: "center" }}>
            {txt.planIncludesTitle}
          </h2>

          <div className="plan-includes-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 40, textAlign: "left" }}>
            {[Smartphone, Target, MessageCircle, BarChart3].map((PlanIcon, idx) => {
              const planItem = qMessages.planItems[idx];
              if (!planItem) return null;
              return (
                <div key={planItem.href} className="plan-include-card" style={{ background: "#141414", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: 16, padding: 20, textAlign: "center" }}>
                  <PlanIcon size={28} color="#c4b5fd" style={{ margin: "0 auto 12px", display: "block" }} aria-hidden="true" />
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, color: "#ffffff" }}>{planItem.title}</h3>
                  <p style={{ fontSize: 12, color: "#999999", lineHeight: 1.5, marginBottom: 16 }}>{planItem.desc}</p>
                  <button className="open-mini-btn" onClick={handleFinishOnboarding}>{txt.btnOpenFree}</button>
                </div>
              );
            })}
          </div>

          {/* Primary Action Button Bottom */}
          <div style={{ display: "flex", justifyContent: "center", width: "100%", marginBottom: 16 }}>
            <button
              className="action-plan-btn"
              onClick={handleFinishOnboarding}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                padding: "18px 40px",
                background: "linear-gradient(135deg, #e8d5f5 0%, #c4b5fd 40%, #ddd6fe 100%)",
                color: "#1a1a1a",
                border: "none",
                borderRadius: 9999,
                fontSize: 17,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 6px 28px rgba(196, 181, 253, 0.4)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                maxWidth: "100%",
              }}
            >
              {txt.btnActionPlan}
            </button>
          </div>

          <div className="lucky-banner" style={{ fontSize: 13, fontWeight: 600, color: "#e8b4f8", marginTop: 12, marginBottom: 20 }}>
            {txt.luckyBanner}
          </div>

          <div className="saved-banner" style={{ border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: 12, padding: 12, fontSize: 12, fontWeight: 600, color: "#999999", maxWidth: 320, margin: "32px auto 0", background: "rgba(255, 255, 255, 0.01)" }}>
            {txt.savedBanner}
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // STEP 10: CHOOSE LANGUAGE QUESTION STEP
  // ─────────────────────────────────────────
  if (currentStep === 10) {
    return (
      <div className="quiz-page" style={{ display: "flex", flexDirection: "column", minHeight: "100dvh", background: "#08080c", color: "#ffffff" }}>
        {renderToast()}
        {/* Header */}
        <div className="quiz-header" style={{ display: "flex", alignItems: "center", padding: "16px 20px", maxWidth: 600, margin: "0 auto", width: "100%" }}>
          <button
            className="quiz-back-btn"
            onClick={() => setCurrentStep(9)}
            title={messages.common.back}
            aria-label={messages.common.back}
            style={{ background: "none", border: "none", color: "#ffffff", fontSize: 20, cursor: "pointer", marginRight: 16 }}
          >
            ←
          </button>
          <div className="quiz-progress-container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div className="quiz-progress-bar" style={{ flex: 1, height: 6, background: "rgba(255, 255, 255, 0.06)", borderRadius: 3, overflow: "hidden", marginRight: 16 }}>
              <div className="quiz-progress-fill" style={{ height: "100%", width: "100%", background: "#c4b5fd", borderRadius: 3 }} />
            </div>
            <div className="quiz-step-count" style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.4)" }}>
              {txt.stepOf(10, 10)}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="quiz-body" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "16px 20px", maxWidth: 540, margin: "0 auto", width: "100%" }}>
          <div className="quiz-question" style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: 16, background: "rgba(196, 181, 253, 0.12)", margin: "0 auto 14px" }}>
              <Globe size={30} color="#c4b5fd" aria-hidden="true" />
            </div>
            <h2 className="quiz-question-title" style={{ fontFamily: "DM Serif Display, serif", fontSize: "clamp(24px, 5vw, 32px)", fontWeight: 400, marginBottom: 8, color: "#ffffff" }}>
              {txt.chooseLangTitle}
            </h2>
            <p className="quiz-question-desc" style={{ fontSize: 14, color: "#999999" }}>
              {txt.chooseLangDesc}
            </p>
          </div>

          <div className="quiz-options" style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", maxHeight: "60vh", overflowY: "auto", paddingRight: 4 }}>
            {modalLanguages.map((langItem) => {
              const isSelected = language === langItem.code;
              return (
                <button
                  key={langItem.code}
                  className={`quiz-option ${isSelected ? "selected" : ""}`}
                  onClick={() => handleLanguageSelect(langItem.code)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 18px",
                    background: isSelected ? "rgba(196, 181, 253, 0.12)" : "#121217",
                    border: isSelected ? "1.5px solid #c4b5fd" : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 14,
                    color: "#ffffff",
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.2s ease",
                  }}
                >
                  <CountryFlag
                    countryCode={langItem.countryCode}
                    size={24}
                  />

                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#ffffff", fontSize: 15, fontWeight: 700 }}>{langItem.nativeName}</div>
                    <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12 }}>{langItem.name}</div>
                  </div>
                  
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      border: isSelected ? "6px solid #c4b5fd" : "2px solid rgba(255, 255, 255, 0.3)",
                      background: isSelected ? "#ffffff" : "transparent",
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // STEPS 0 - 9: QUIZ QUESTIONS
  // ─────────────────────────────────────────
  const q = localizedQuizQuestions[currentStep];
  const progressPercent = ((currentStep + 1) / (localizedQuizQuestions.length + 1)) * 100;

  return (
    <div className="quiz-page" style={{ display: "flex", flexDirection: "column", minHeight: "100dvh", background: "#08080c", color: "#ffffff" }}>
      {/* Header */}
      <div className="quiz-header" style={{ display: "flex", alignItems: "center", padding: "16px 20px", maxWidth: 600, margin: "0 auto", width: "100%" }}>
        <button
          className="quiz-back-btn"
          onClick={() => currentStep > 0 && setCurrentStep((prev) => prev - 1)}
          style={{
            background: "none",
            border: "none",
            color: "#ffffff",
            fontSize: 20,
            cursor: currentStep > 0 ? "pointer" : "default",
            opacity: currentStep > 0 ? 1 : 0.3,
            marginRight: 16,
          }}
        >
          ←
        </button>
        <div className="quiz-progress-container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div className="quiz-progress-bar" style={{ flex: 1, height: 6, background: "rgba(255, 255, 255, 0.06)", borderRadius: 3, overflow: "hidden", marginRight: 16 }}>
            <div className="quiz-progress-fill" style={{ height: "100%", width: `${progressPercent}%`, background: "#c4b5fd", borderRadius: 3, transition: "width 0.4s ease" }} />
          </div>
          <div className="quiz-step-count" style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.4)" }}>
            {txt.stepOf(currentStep + 1, 10)}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="quiz-body" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "16px 20px", maxWidth: 540, margin: "0 auto", width: "100%" }}>
        <div className="quiz-question" style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: 16, background: "rgba(196, 181, 253, 0.12)", margin: "0 auto 16px" }}>
            <q.Icon size={28} color="#c4b5fd" aria-hidden="true" />
          </div>
          <h2 className="quiz-question-title" style={{ fontFamily: "DM Serif Display, serif", fontSize: "clamp(24px, 5vw, 34px)", fontWeight: 400, marginBottom: 10, color: "#ffffff", lineHeight: 1.25 }}>
            {q.title}
          </h2>
          <p className="quiz-question-desc" style={{ fontSize: 15, color: "#999999", lineHeight: 1.5 }}>
            {q.desc}
          </p>
        </div>

        {q.isNameInput ? (
          <div style={{ width: "100%" }}>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleNameSubmit()}
              placeholder={txt.namePlaceholder}
              maxLength={30}
              autoFocus
              style={{
                width: "100%",
                textAlign: "center",
                fontSize: 18,
                padding: "18px 24px",
                borderRadius: 16,
                background: "rgba(255, 255, 255, 0.05)",
                border: "1.5px solid rgba(196, 181, 253, 0.3)",
                color: "#ffffff",
                outline: "none",
                marginBottom: 24,
              }}
            />
            <button
              className="quiz-next-btn"
              onClick={handleNameSubmit}
              disabled={!userName.trim()}
              style={{
                width: "100%",
                padding: "16px 32px",
                background: "linear-gradient(135deg, #e8d5f5 0%, #c4b5fd 40%, #ddd6fe 100%)",
                color: "#1a1a1a",
                border: "none",
                borderRadius: 999,
                fontSize: 17,
                fontWeight: 700,
                cursor: userName.trim() ? "pointer" : "not-allowed",
                opacity: userName.trim() ? 1 : 0.4,
              }}
            >
              {txt.btnChooseLang}
            </button>
          </div>
        ) : (
          <div className="quiz-options" style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
            {q.options?.map((opt, i) => {
              const isSelected = quizAnswers[currentStep] === i;
              return (
                <button
                  key={i}
                  className={`quiz-option ${isSelected ? "selected" : ""}`}
                  onClick={() => selectOption(i)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "16px 20px",
                    background: isSelected ? "rgba(196, 181, 253, 0.12)" : "#121217",
                    border: isSelected ? "1.5px solid #c4b5fd" : "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 16,
                    color: "#ffffff",
                    fontSize: 15,
                    fontWeight: 500,
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 700,
                      background: isSelected ? "#c4b5fd" : "rgba(255, 255, 255, 0.08)",
                      color: isSelected ? "#121217" : "#c4b5fd",
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    {OPTION_KEYS[i] ?? i + 1}
                  </span>
                  <span style={{ flex: 1 }}>{opt.text}</span>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      border: isSelected ? "6px solid #c4b5fd" : "2px solid rgba(255, 255, 255, 0.3)",
                      background: isSelected ? "#ffffff" : "transparent",
                    }}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
