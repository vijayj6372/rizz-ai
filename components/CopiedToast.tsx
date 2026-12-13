"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CopiedToastProps {
  visible: boolean;
  onHide: () => void;
  message?: string;
}

export const CopiedToast: React.FC<CopiedToastProps> = ({
  visible,
  onHide,
  message,
}) => {
  const { messages } = useLanguage();
  const displayMessage = message || messages.common.copiedToClipboard;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (visible) {
      timerRef.current = setTimeout(() => {
        onHide();
      }, 2000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, onHide]);

  if (!visible) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[var(--foreground)] text-white text-[13.5px] font-bold shadow-[0_10px_30px_rgba(0,0,0,0.25)] border border-white/10">
        <div className="w-5 h-5 rounded-full bg-[#2E9B71] flex items-center justify-center text-white shrink-0">
          <Check size={12} strokeWidth={3} />
        </div>
        <span>{displayMessage}</span>
        <ArrowUpRight size={14} strokeWidth={1.75} className="shrink-0 text-[#FFD166]" aria-hidden="true" />
      </div>
    </div>
  );
};
