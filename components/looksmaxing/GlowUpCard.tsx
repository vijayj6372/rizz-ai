import React from "react";
import { cn } from "@/lib/utils";

interface GlowUpCardProps {
  emoji: React.ReactNode;
  title: string;
  sub: string;
  priority: string;
  priorityColor: string;
  className?: string;
}

/**
 * GlowUpCard - Priority-based tip card for the Glow-Up Tips tab
 * Shows a lucide icon, title, priority badge, and description
 */
export function GlowUpCard({ emoji, title, sub, priority, priorityColor, className }: GlowUpCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-[14px]",
        "bg-[#1B2B24] border border-white/10 rounded-[18px] p-[16px]",
        "transition-colors duration-200",
        "hover:border-white/20",
        className
      )}
    >
      <div
        className="flex-shrink-0 flex items-center justify-center"
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          backgroundColor: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.05)",
        } as React.CSSProperties}
      >
        <span style={{ fontSize: 22 }}>{emoji}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[15px] font-black text-white m-0 mb-[2px]">{title}</p>
        <p
          className="text-[9px] font-black tracking-[1.5px] uppercase m-0 mb-[3px]"
          style={{ color: priorityColor }}
        >
          {priority}
        </p>
        <p className="text-[11.5px] font-medium text-white/50 leading-[1.35] m-0">{sub}</p>
      </div>
    </div>
  );
}