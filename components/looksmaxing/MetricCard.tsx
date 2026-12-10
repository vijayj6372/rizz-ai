import React from "react";
import { Crown, Star, ThumbsUp, TrendingUp, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  score: number;
  className?: string;
  animate?: boolean;
}

/**
 * MetricCard - Dark theme metric display card
 * Shows a single metric with score, tier label, and progress bar
 * Used in the Ratings tab (page 0)
 */
export function MetricCard({ label, score, className, animate = true }: MetricCardProps) {
  const tier = getTier(score);
  const TierIcon = tier.Icon;
  const [c1, c2] = barColors(score);

  return (
    <div
      className={cn(
        "looksmaxing-card relative flex flex-col",
        "bg-[#1B2B24] border border-white/10 border-l-[3.5px]",
        "rounded-[20px] overflow-hidden",
        "transition-colors duration-200",
        "hover:border-white/20",
        className
      )}
      style={{
        borderLeftColor: c1,
      } as React.CSSProperties}
    >
      <div className="flex flex-col gap-[6px] p-[14px] flex-1">
        <span className="text-[12px] font-semibold tracking-[0.02em] text-white/65">
          {label}
        </span>
        <span
          className="text-[40px] font-black text-white leading-[1.1]"
          style={{ fontFamily: "var(--font-lilita-one), 'LilitaOne', cursive" }}
        >
          {score}
        </span>
        <div className="flex items-center gap-[6px]">
          <TierIcon size={13} color={tier.color} className="shrink-0" aria-hidden="true" />
          <span className="text-[12px] font-extrabold" style={{ color: tier.color }}>
            {tier.label}
          </span>
        </div>
        <div className="h-[7px] bg-white/5 rounded-[3.5px] overflow-hidden mt-[4px]">
          <div
            className="h-full rounded-[3.5px]"
            style={{
              width: animate ? `${score}%` : "0%",
              background: `linear-gradient(90deg, ${c1}, ${c2})`,
              boxShadow: `0 0 6px ${c1}`,
              transition: animate ? "width 1.2s cubic-bezier(0.16, 1, 0.3, 1)" : "none",
            } as React.CSSProperties}
          />
        </div>
      </div>
    </div>
  );
}

function getTier(s: number): { label: string; color: string; textColor: string; Icon: LucideIcon } {
  if (s >= 90) return { label: "Chad", color: "#10B981", textColor: "#065F46", Icon: Crown };
  if (s >= 80) return { label: "Chadlite", color: "#3B82F6", textColor: "#1E40AF", Icon: Zap };
  if (s >= 70) return { label: "High-Tier Normie", color: "#F59E0B", textColor: "#92400E", Icon: Star };
  if (s >= 60) return { label: "Normie", color: "#EC4899", textColor: "#9D174D", Icon: ThumbsUp };
  return { label: "Below Average", color: "#EF4444", textColor: "#991B1B", Icon: TrendingUp };
}

function barColors(s: number): [string, string] {
  if (s >= 80) return ["#22C55E", "#16A34A"];
  if (s >= 70) return ["#86EFAC", "#22C55E"];
  if (s >= 60) return ["#FACC15", "#CA8A04"];
  if (s >= 50) return ["#F97316", "#C2410C"];
  return ["#EF4444", "#B91C1C"];
}