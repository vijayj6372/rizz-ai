"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Download, Share2, X } from "lucide-react";

interface ShareableCardProps {
  userName: string;
  score: number;
  tier: { label: string; color: string; emoji: React.ReactNode };
  ratings: Array<{ label: string; score: number }>;
  isFemale: boolean;
  onClose: () => void;
  onDownload: () => Promise<void>;
  onShare: () => Promise<void>;
  className?: string;
}

/**
 * ShareableCard - Export/share card for analysis results
 * Shows user's score, tier, and ratings in a shareable format
 */
export function ShareableCard({
  userName,
  score,
  tier,
  ratings,
  isFemale,
  onClose,
  onDownload,
  onShare,
  className,
}: ShareableCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    await onDownload();
  };

  const handleShare = async () => {
    await onShare();
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative w-full max-w-[380px] mx-auto",
        className
      )}
      style={{
        background: "#17231D",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "4px 24px 4px 4px",
        padding: "28px 24px 32px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.24)",
      } as React.CSSProperties}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-[16px] right-[16px] z-10 flex items-center justify-center w-[36px] h-[36px] rounded-[12px] bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-200"
        aria-label="Close share card"
        style={{ backdropFilter: "blur(8px)" }}
      >
        <X size={18} />
      </button>

      {/* Decorative top accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[60px] h-[4px] rounded-b-[2px]"
        style={{
          background: isFemale ? "#D5B4BD" : tier.color,
        }}
      />

      {/* Header */}
      <div className="relative flex flex-col items-center text-center mb-[20px] pt-[8px]">
        <p className="text-[11px] font-black tracking-[2px] uppercase text-white/40 mb-[4px]">
          Your look score
        </p>
        <p
          className="text-[32px] font-black text-white mb-[6px]"
          style={{ fontFamily: "var(--font-lilita-one), 'LilitaOne', cursive" }}
        >
          {userName || "Anonymous"}
        </p>

        {/* Tier badge */}
        <div
          className="flex items-center gap-[8px] px-[16px] py-[6px] rounded-[100px]"
          style={{
            background: `linear-gradient(135deg, ${tier.color}25, ${tier.color}10)`,
            border: `1px solid ${tier.color}40`,
          }}
        >
          <span style={{ fontSize: 20 }}>{tier.emoji}</span>
          <span
            className="text-[13px] font-extrabold tracking-[0.5px]"
            style={{ color: tier.color }}
          >
            {tier.label}
          </span>
        </div>

        {/* Main score */}
        <div className="mt-[16px] flex items-center justify-center gap-[4px]">
          <span
            className="text-[72px] font-black leading-[1]"
            style={{
              fontFamily: "var(--font-lilita-one), 'LilitaOne', cursive",
              color: tier.color,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: tier.color,
            }}
          >
            {score}
          </span>
          <span className="text-[14px] font-medium text-white/50 self-end mb-[4px]">/100</span>
        </div>
      </div>

      {/* Divider */}
      <div
        className="w-full h-[1px] my-[16px]"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
        }}
      />

      {/* Ratings grid */}
      <div className="grid grid-cols-2 gap-[10px] mb-[20px]">
        {ratings.map((r, i) => {
          const [c1, c2] = barColors(r.score);
          return (
            <div
              key={i}
              className="relative rounded-[16px] p-[14px] flex flex-col"
              style={{
                background: "rgba(27,43,36,0.8)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <span className="text-[11px] font-semibold tracking-[0.03em] text-white/55 mb-[2px]">
                {r.label}
              </span>
              <span
                className="text-[28px] font-extrabold text-white mb-[6px]"
                style={{ fontFamily: "var(--font-lilita-one), 'LilitaOne', cursive" }}
              >
                {r.score}
              </span>
              <div className="h-[6px] bg-white/5 rounded-[3px] overflow-hidden">
                <div
                  className="h-full rounded-[3px]"
                  style={{
                    width: `${r.score}%`,
                    background: `linear-gradient(90deg, ${c1}, ${c2})`,
                    boxShadow: `0 0 8px ${c1}`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div
        className="w-full h-[1px] mb-[16px]"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
        }}
      />

      {/* Action buttons */}
      <div className="flex items-center justify-center gap-[10px]">
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-[8px] px-[18px] py-[12px] rounded-[4px_12px_4px_4px] font-semibold text-[13px] text-[#12201B] transition-all duration-200"
          style={{
            background: "#BFD69D",
            boxShadow: "none",
          }}
        >
          <Download size={16} />
          Download
        </button>
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-[8px] px-[18px] py-[12px] rounded-[12px] font-semibold text-[13px] text-white/80 transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.1)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
          }}
        >
          <Share2 size={16} />
          Share
        </button>
      </div>

      {/* Watermark */}
      <p className="text-[9px] font-medium text-white/20 text-center mt-[16px] tracking-[0.5px]">
        Generated by RizzAI • looksmaxing analysis
      </p>
    </div>
  );
}

function barColors(s: number): [string, string] {
  if (s >= 80) return ["#22C55E", "#16A34A"];
  if (s >= 70) return ["#86EFAC", "#22C55E"];
  if (s >= 60) return ["#FACC15", "#CA8A04"];
  if (s >= 50) return ["#F97316", "#C2410C"];
  return ["#EF4444", "#B91C1C"];
}