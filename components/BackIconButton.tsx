"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { playClickSound } from "@/lib/sound";

interface BackIconButtonProps {
  /** Fallback route when there is no same-origin browser history entry */
  fallbackHref?: string;
  /** Visual surface contrast variant */
  variant?: "light" | "dark";
  /** Optional extra Tailwind classes */
  className?: string;
}

/** Minimalist coral chevron back button shared across tool headers. */
export function BackIconButton({
  fallbackHref = "/",
  variant = "light",
  className = "",
}: BackIconButtonProps) {
  const router = useRouter();
  const { messages, localizeHref } = useLanguage();
  const isDark = variant === "dark";

  const handleBack = () => {
    playClickSound();
    const historyState =
      typeof window !== "undefined" ? (window.history.state as { __NA?: boolean } | null) : null;
    const sameOriginReferrer =
      typeof document !== "undefined" &&
      Boolean(document.referrer) &&
      document.referrer.startsWith(window.location.origin);

    if ((historyState?.__NA || sameOriginReferrer) && window.history.length > 1) {
      router.back();
    } else {
      router.push(localizeHref(fallbackHref));
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      style={{ color: "rgb(248, 107, 109)" }}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm transition-[transform,background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(248,107,109)] cursor-pointer ${
        isDark
          ? "bg-white/5 border-white/15 hover:bg-[rgba(248,107,109,0.14)] hover:border-[rgba(248,107,109,0.5)]"
          : "bg-white/90 border-[#D5DFF8] hover:bg-white hover:border-[rgb(248,107,109)] hover:shadow"
      } ${className}`}
      aria-label={messages.common.goBack}
    >
      <ChevronLeft size={22} strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}
