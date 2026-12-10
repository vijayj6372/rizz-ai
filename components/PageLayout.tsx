import React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BackIconButton } from "./BackIconButton";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface PageLayoutProps {
  children: React.ReactNode;
  /** Show a back button / breadcrumb at the top of the page */
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
  /** Back control presentation: text pill or minimalist colored chevron icon */
  backVariant?: "pill" | "icon";
  /** Optional title or eyebrow */
  title?: string;
  subtitle?: string;
  /** Optional header slot (for backward compat) */
  header?: React.ReactNode;
  /** Optional right action */
  rightAction?: React.ReactNode;
  /** Remove max-width for full-bleed layouts */
  fullWidth?: boolean;
  /** Restrict container to 800px for editorial/legal pages */
  narrow?: boolean;
  /** Variant for compatibility */
  variant?: "light" | "dark";
  /** Light pages can use the brand gradient, warm paper, or plain white */
  surface?: "brand" | "paper" | "plain";
  /** Optional page-specific background for dark tools */
  darkBackground?: string;
}

export function PageLayout({
  children,
  showBack = false,
  backHref = "/",
  backLabel = "Back to home",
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
      {/* Universal Sticky Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 w-full pt-24 pb-10 sm:pt-28 sm:pb-14">
        <div className={containerClass}>
          {/* Top navigation row if showBack or header is provided */}
          {(showBack || header || title || rightAction) && (
            <div
              className={`flex items-center justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b ${
                isDark ? "border-white/15" : "border-[#C6D4FA]"
              }`}
            >
              <div className="flex items-center gap-3">
                {showBack &&
                  (backVariant === "icon" ? (
                    <BackIconButton fallbackHref={backHref} variant={variant} />
                  ) : (
                    <Link
                      href={backHref}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[13px] font-bold transition-all text-decoration-none shadow-sm hover:shadow ${
                        isDark
                          ? "bg-white/10 border-white/20 text-white hover:border-[#F66668]"
                          : "bg-white/90 border-[#D5DFF8] text-[#17192E] hover:border-[#F66668]"
                      }`}
                      aria-label={backLabel}
                    >
                      <ChevronLeft size={16} className="text-[#F66668]" />
                      <span>{backLabel}</span>
                    </Link>
                  ))}

                {title && (
                  <div>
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

          {/* Page Body */}
          {children}
        </div>
      </main>

      {/* Universal Footer */}
      <Footer variant={variant} darkBackground={darkBackground} />
    </div>
  );
}
