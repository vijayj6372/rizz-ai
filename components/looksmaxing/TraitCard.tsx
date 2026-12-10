import React from "react";
import { cn } from "@/lib/utils";

interface TraitCardProps {
  emoji: React.ReactNode;
  label: string;
  value: string;
  accent: string;
  className?: string;
}

/**
 * TraitCard - Facial trait display card for the Analysis tab
 * Shows a lucide icon inline with trait label, and value with accent border
 */
export function TraitCard({ emoji, label, value, accent, className }: TraitCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-[8px] min-h-[108px] rounded-[18px] overflow-hidden p-[16px] bg-[#1B2B24] transition-colors duration-200 hover:border-white/20",
        className
      )}
      style={{
        border: `1px solid ${accent}35`,
      } as React.CSSProperties}
    >
      <span
        className="inline-flex items-center gap-[6px] text-[11px] font-semibold tracking-[0.03em]"
        style={{ color: accent }}
      >
        <span className="inline-flex shrink-0">{emoji}</span>
        <span>{label}</span>
      </span>
      <span className="text-[16px] font-black text-white leading-[1.25]">{value}</span>
    </div>
  );
}