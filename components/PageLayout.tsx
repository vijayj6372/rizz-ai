"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BackIconButton } from "./BackIconButton";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SettingsSheet } from "./SettingsSheet";

interface PageLayoutProps {
  children: React.ReactNode;
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
  backVariant?: "pill" | "icon";
  title?: string;
  subtitle?: string;
  header?: React.ReactNode;
  rightAction?: React.ReactNode;
  fullWidth?: boolean;
  narrow?: boolean;
  variant?: "light" | "dark";
  surface?: "brand" | "paper" | "plain";
  darkBackground?: string;
}

export function PageLayout({
  children,
  showBack = false,
  backHref = "/",
  backLabel,
  backVariant = "pill",
  title,
  subtitle,
  header,
  rightAction,
  fullWidth = false,
  narrow = false,
  variant = "light",
  surface = "brand",
  darkBackground,
}: PageLayoutProps) {
  const { messages, localizeHref } = useLanguage();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const resolvedBackLabel = backLabel || messages.common.backToHome;
  const resolvedBackHref = localizeHref(backHref);

  const isDark = variant === "dark";
  const containerClass = fullWidth
    ? "w-full px-4 sm:px-6 lg:px-8"
    : narrow
    ? "w-full max-w-[840px] mx-auto px-4 sm:px-6"
    : "w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8";

  return (
    <div
      className={`min-h-screen flex flex-col antialiased ${
        isDark
          ? "text-white"
          : surface === "paper"
            ? "bg-[#f6f5f2] text-zinc-900"
            : surface === "plain"
              ? "bg-white text-zinc-950"
              : "plug-gradient-bg text-[var(--foreground)]"
      }`}
      style={
        isDark
          ? ({
              "--color-foreground": "#FAFAFA",
              background:
                darkBackground ??
                "linear-gradient(180deg, #060726 0%, #0E133D 52%, #181C58 100%)",
            } as React.CSSProperties)
          : undefined
      }
    >
      {/* Universal Sticky Navbar with Global Language Selector & Settings */}
      <Navbar onOpenSettings={() => setSettingsOpen(true)} />

      {/* Main Container */}
      <main className="flex-1 w-full pt-24 pb-10 sm:pt-28 sm:pb-14">
        <div className={containerClass}>
          {(showBack || header || title || rightAction) && (
            <div
              className={`flex items-center justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b ${
                isDark ? "border-white/15" : "border-[#C6D4FA]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {showBack &&
                  (backVariant === "icon" ? (
                    <BackIconButton fallbackHref={resolvedBackHref} variant={variant} />
                  ) : (
                    <Link
                      href={resolvedBackHref}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[13px] font-bold transition-all text-decoration-none shadow-sm hover:shadow ${
                        isDark
                          ? "bg-white/10 border-white/20 text-white hover:border-[#F66668]"
                          : "bg-white/90 border-[#D5DFF8] text-[#17192E] hover:border-[#F66668]"
                      }`}
                      aria-label={resolvedBackLabel}
                    >
                      <ChevronLeft size={16} className="text-[#F66668]" />
                      <span>{resolvedBackLabel}</span>
                    </Link>
                  ))}

                {title && (
                  <div className="min-w-0">
                    <h1 className="text-2xl sm:text-3xl plug-wordmark m-0 tracking-tight">
                      {title}
                    </h1>
                    {subtitle && (
                      <p
                        className={`text-xs sm:text-sm font-medium m-0 mt-1 ${
                          isDark ? "text-white/75" : "text-[#3E4463]"
                        }`}
                      >
                        {subtitle}
                      </p>
                    )}
                  </div>
                )}

                {header && !title && (
                  <div className="flex items-center">{header}</div>
                )}
              </div>

              {rightAction && <div className="flex items-center gap-2">{rightAction}</div>}
            </div>
          )}

          {children}
        </div>
      </main>

      {/* Universal Footer */}
      <Footer variant={variant} darkBackground={darkBackground} />

      <SettingsSheet
        isOpen={settingsOpen}
        onCloseAction={() => setSettingsOpen(false)}
      />
    </div>
  );
}
