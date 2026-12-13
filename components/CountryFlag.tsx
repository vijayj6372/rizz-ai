"use client";

import React from "react";

interface CountryFlagProps {
  countryCode: string;
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Crisp inline vector flags for all 10 supported locales so Windows, macOS,
 * and mobile browsers always render graphic flags reliably offline or online.
 */
export function CountryFlag({
  countryCode,
  size = 20,
  className = "",
  label,
}: CountryFlagProps) {
  const code = countryCode.toLowerCase();
  const height = Math.round(size * 0.72);
  const ariaProps = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  return (
    <span
      className={className}
      {...ariaProps}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height,
        borderRadius: 4,
        overflow: "hidden",
        flexShrink: 0,
        boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.1)",
        background: "#f8fafc",
      }}
    >
      {code === "us" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect width="28" height="20" fill="#fff" />
          <rect y="0" width="28" height="1.54" fill="#b22234" />
          <rect y="3.08" width="28" height="1.54" fill="#b22234" />
          <rect y="6.15" width="28" height="1.54" fill="#b22234" />
          <rect y="9.23" width="28" height="1.54" fill="#b22234" />
          <rect y="12.31" width="28" height="1.54" fill="#b22234" />
          <rect y="15.38" width="28" height="1.54" fill="#b22234" />
          <rect y="18.46" width="28" height="1.54" fill="#b22234" />
          <rect width="12.6" height="10.77" fill="#3c3b6e" />
          <g fill="#fff">
            <circle cx="2.5" cy="2.2" r="0.65" />
            <circle cx="6.3" cy="2.2" r="0.65" />
            <circle cx="10.1" cy="2.2" r="0.65" />
            <circle cx="4.4" cy="4.2" r="0.65" />
            <circle cx="8.2" cy="4.2" r="0.65" />
            <circle cx="2.5" cy="6.2" r="0.65" />
            <circle cx="6.3" cy="6.2" r="0.65" />
            <circle cx="10.1" cy="6.2" r="0.65" />
            <circle cx="4.4" cy="8.3" r="0.65" />
            <circle cx="8.2" cy="8.3" r="0.65" />
          </g>
        </svg>
      )}
      {code === "es" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect width="28" height="20" fill="#aa151b" />
          <rect y="5" width="28" height="10" fill="#f1bf00" />
          <rect x="6" y="7.5" width="3.5" height="5" rx="0.8" fill="#aa151b" />
        </svg>
      )}
      {code === "de" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect y="0" width="28" height="6.67" fill="#111111" />
          <rect y="6.67" width="28" height="6.67" fill="#dd0000" />
          <rect y="13.33" width="28" height="6.67" fill="#ffce00" />
        </svg>
      )}
      {code === "fr" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect x="0" width="9.33" height="20" fill="#002395" />
          <rect x="9.33" width="9.34" height="20" fill="#ffffff" />
          <rect x="18.67" width="9.33" height="20" fill="#ed2939" />
        </svg>
      )}
      {code === "br" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect width="28" height="20" fill="#009c3b" />
          <polygon points="14,2.5 25,10 14,17.5 3,10" fill="#ffdf00" />
          <circle cx="14" cy="10" r="4.1" fill="#002776" />
          <path d="M10.3 9.4 Q14 8.2 17.7 10.6" stroke="#ffffff" strokeWidth="1" fill="none" />
        </svg>
      )}
      {code === "it" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect x="0" width="9.33" height="20" fill="#009246" />
          <rect x="9.33" width="9.34" height="20" fill="#ffffff" />
          <rect x="18.67" width="9.33" height="20" fill="#ce2b37" />
        </svg>
      )}
      {code === "ru" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect y="0" width="28" height="6.67" fill="#ffffff" />
          <rect y="6.67" width="28" height="6.67" fill="#0039a6" />
          <rect y="13.33" width="28" height="6.67" fill="#d52b1e" />
        </svg>
      )}
      {code === "cn" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect width="28" height="20" fill="#de2910" />
          <polygon points="5.5,2.4 6.2,4.6 8.5,4.6 6.6,5.9 7.3,8.1 5.5,6.8 3.7,8.1 4.4,5.9 2.5,4.6 4.8,4.6" fill="#ffde00" />
          <circle cx="10.4" cy="2.6" r="0.7" fill="#ffde00" />
          <circle cx="12" cy="4.4" r="0.7" fill="#ffde00" />
          <circle cx="12" cy="6.8" r="0.7" fill="#ffde00" />
          <circle cx="10.4" cy="8.5" r="0.7" fill="#ffde00" />
        </svg>
      )}
      {code === "jp" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect width="28" height="20" fill="#ffffff" />
          <circle cx="14" cy="10" r="5" fill="#bc002d" />
        </svg>
      )}
      {code === "in" && (
        <svg viewBox="0 0 28 20" width={size} height={height} aria-hidden="true">
          <rect y="0" width="28" height="6.67" fill="#ff9933" />
          <rect y="6.67" width="28" height="6.67" fill="#ffffff" />
          <rect y="13.33" width="28" height="6.67" fill="#138808" />
          <circle cx="14" cy="10" r="2.3" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="14" cy="10" r="0.6" fill="#000080" />
        </svg>
      )}
    </span>
  );
}
