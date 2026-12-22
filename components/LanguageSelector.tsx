"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LANGUAGES, useLanguage } from "@/context/LanguageContext";
import { CountryFlag } from "./CountryFlag";

interface LanguageSelectorProps {
  variant?: "light" | "dark";
  align?: "left" | "right";
  compact?: boolean;
  hideLabel?: boolean;
  className?: string;
}

export function LanguageSelector({
  variant = "light",
  align = "right",
  compact = false,
  hideLabel = false,
  className = "",
}: LanguageSelectorProps) {
  const { language, setLanguage, currentLanguageOption, messages } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isDark = variant === "dark";

  return (
    <div
      ref={rootRef}
      className={`relative inline-block ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={messages.nav.languageMenuAria}
        className={`inline-flex items-center gap-1.5 rounded-full border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 ${
          compact ? "h-8 px-2.5 text-xs" : "h-9 px-3 text-[13px]"
        } font-semibold whitespace-nowrap ${
          isDark
            ? "border-white/15 bg-white/[0.08] text-white/90 hover:bg-white/[0.14] hover:border-white/25 focus-visible:ring-white/40"
            : "border-black/[0.08] bg-white/80 text-[#18191F] shadow-xs hover:bg-white hover:border-[#D95B5B]/35 focus-visible:ring-[#D95B5B]/40"
        }`}
      >
        <Globe
          size={compact ? 14 : 15}
          className={isDark ? "text-purple-300 shrink-0" : "text-[#D95B5B] shrink-0"}
          aria-hidden="true"
        />
        {!hideLabel && (
          <span className={compact ? "hidden sm:inline max-w-[78px] truncate" : "max-w-[84px] truncate sm:max-w-none"}>
            {currentLanguageOption.nativeName}
          </span>
        )}
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          } ${isDark ? "text-white/60" : "text-[#6D7180]"}`}
        />
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label={messages.common.selectLanguage}
          className={`absolute top-full mt-2 z-[90] w-[240px] max-w-[calc(100vw-24px)] rounded-2xl border p-1.5 shadow-2xl backdrop-blur-xl ${
            align === "right" ? "right-0" : "left-0"
          } ${
            isDark
              ? "border-white/12 bg-[#141418]/95 text-white shadow-black/50"
              : "border-black/[0.08] bg-white/95 text-[#18191F] shadow-black/10"
          }`}
        >
          <div
            className={`px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider ${
              isDark ? "text-white/45" : "text-[#6D7180]"
            }`}
          >
            {messages.common.selectLanguage}
          </div>
          <div className="max-h-[70vh] overflow-y-auto space-y-0.5 pr-0.5">
            {LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setLanguage(lang.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13.5px] transition-colors ${
                    isSelected
                      ? isDark
                        ? "bg-purple-500/20 text-white font-semibold"
                        : "bg-[#D95B5B]/[0.1] text-[#D95B5B] font-semibold"
                      : isDark
                        ? "text-white/85 hover:bg-white/[0.07]"
                        : "text-[#18191F] hover:bg-black/[0.04]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <CountryFlag countryCode={lang.countryCode} size={20} />
                    <span className="truncate">{lang.nativeName}</span>
                  </span>
                  {isSelected && (
                    <Check
                      size={15}
                      aria-hidden="true"
                      className={isDark ? "text-purple-300 shrink-0" : "text-[#D95B5B] shrink-0"}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
