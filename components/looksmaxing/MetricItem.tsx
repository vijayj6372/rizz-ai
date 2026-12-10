import React from "react";
import { cn } from "@/lib/utils";

interface MetricItemProps {
  label: string;
  score: number;
  animate?: boolean;
  isFemale?: boolean;
  className?: string;
}

/**
 * MetricItem - Compact metric display for the 2x3 grid in Ratings tab
 * Simpler version of MetricCard for dense grid layout
 */
export function MetricItem({ label, score, animate = true, isFemale = false, className }: MetricItemProps) {
  const barColor = getBarColor(score, isFemale);

  return (
    <div className={cn("flex flex-col gap-[3px]", className)}>
      <span className="text-[14px] font-medium text-white/70 font-sans">{label}</span>
      <span className="text-[36px] font-extrabold text-white leading-[1.1] font-sans">{score}</span>
      <div className="w-full h-[8px] bg-white/20 rounded-[4px] overflow-hidden mt-[4px]">
        <div
          className="h-full rounded-[4px] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            width: animate ? `${score}%` : "0%",
            backgroundColor: barColor,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

function getBarColor(score: number, isFemale: boolean): string {
  if (score >= 80) {
    return "#BFD69D";
  } else if (score >= 70) {
    return isFemale ? "#D5B4BD" : "#BFD69D";
  } else if (score >= 55) {
    return isFemale ? "#C99BA7" : "#A8BE8A";
  } else {
    return "#D97706";
  }
}