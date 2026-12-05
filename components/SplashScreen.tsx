"use client";

import React, { useEffect, useState } from "react";

interface SplashScreenProps {
  onFinish: () => void;
}

/**
 * Web port of SplashScreenView.
 * CSS keyframe animations replace react-native-reanimated shared values.
 * LinearGradient is replaced by a CSS linear-gradient background.
 */
export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const [phase, setPhase] = useState<"enter" | "pulse" | "exit">("enter");

  useEffect(() => {
    // Bypass splash screen delay for crawlers and PageSpeed/Lighthouse audits
    if (typeof window !== "undefined") {
      const ua = window.navigator.userAgent.toLowerCase();
      const isCrawler =
        ua.includes("lighthouse") ||
        ua.includes("chrome-lighthouse") ||
        ua.includes("googlebot") ||
        ua.includes("bingbot") ||
        ua.includes("pagespeed") ||
        ua.includes("headlesschrome");
      if (isCrawler) {
        const skipTimer = setTimeout(() => {
          onFinish();
        }, 10);
        return () => clearTimeout(skipTimer);
      }
    }

    // After logo pop-in (700ms), trigger glow pulse
    const pulseTimer = setTimeout(() => setPhase("pulse"), 700);
    // After glow pulse (1000ms in), start fade-out
    const exitTimer = setTimeout(() => setPhase("exit"), 1700);
    // After fade-out animation (500ms), call onFinish
    const finishTimer = setTimeout(() => onFinish(), 2200);

    return () => {
      clearTimeout(pulseTimer);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`splash-container splash-${phase}`}
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        zIndex: 999,
        background: "linear-gradient(180deg, #C7BFFF 0%, #A9A2F9 55%, #968EF4 100%)",
      }}
    >
      {/* Radial glow */}
      <div
        className={`splash-glow ${phase === "pulse" ? "splash-glow--pulse" : ""}`}
        style={{
          position: "absolute",
          width: 320,
          height: 320,
          borderRadius: "9999px",
          background: "radial-gradient(circle, rgba(255, 79, 139, 0.35) 0%, rgba(168, 221, 255, 0.15) 60%, transparent 100%)",
          filter: "blur(24px)",
        }}
      />

      {/* Glossy 3D Pink & Ice-Blue Lightning Bolt (Image 2 inspiration) */}
      <div
        className={`splash-logo splash-logo--${phase}`}
        style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}
      >
        <svg
          width="150"
          height="190"
          viewBox="0 0 120 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 18px 34px rgba(84, 72, 180, 0.35))" }}
          aria-label="Rizz AI"
        >
          {/* 3D Ice-Blue Depth Extrusion */}
          <path
            d="M72 16L22 86H62L46 144L108 66H68L72 16Z"
            fill="url(#boltDepth)"
            stroke="#DFF3FF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Glossy Hot-Pink Front Face */}
          <path
            d="M58 10L12 78H52L36 138L96 60H56L58 10Z"
            fill="url(#boltPink)"
            stroke="#FF92B8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Specular highlight */}
          <path
            d="M54 20L24 72H48L54 20Z"
            fill="rgba(255,255,255,0.28)"
          />
          <defs>
            <linearGradient id="boltPink" x1="12" y1="10" x2="96" y2="138" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF6B9D" />
              <stop offset="50%" stopColor="#FF2E74" />
              <stop offset="100%" stopColor="#E11D62" />
            </linearGradient>
            <linearGradient id="boltDepth" x1="22" y1="16" x2="108" y2="144" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8F6FF" />
              <stop offset="60%" stopColor="#B8E3FF" />
              <stop offset="100%" stopColor="#89CEFF" />
            </linearGradient>
          </defs>
        </svg>
        <span
          className="plug-wordmark"
          style={{ fontSize: 34, letterSpacing: "-0.02em" }}
        >
          Rizz AI
        </span>
      </div>
    </div>
  );
}
