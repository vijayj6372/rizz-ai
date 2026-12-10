import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  emoji: React.ReactNode;
  title: string;
  sub: string;
  accent: string;
  className?: string;
}

/**
 * SectionHeader - Styled section header for tabs (Tips, Analysis, Rank)
 * Features accent-colored left border and inline lucide icon
 */
export function SectionHeader({ emoji, title, sub, accent, className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "w-full flex items-center gap-[12px] rounded-[18px] overflow-hidden p-[14px] bg-[#1B2B24] transition-colors duration-200",
        className
      )}
      style={{
        borderWidth: "1px 1px 1px 4px",
        borderStyle: "solid",
        borderColor: `rgba(255,255,255,0.08) rgba(255,255,255,0.08) rgba(255,255,255,0.08) ${accent}`,
      } as React.CSSProperties}
    >
      <div className="flex-shrink-0 flex items-center justify-center" style={{ color: accent }}>
        {emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[16px] font-black text-white m-0">{title}</p>
        <p className="text-[11px] font-semibold text-white/50 m-0 mt-[2px]">{sub}</p>
      </div>
    </div>
  );
}