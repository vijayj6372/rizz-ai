"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";
import { LOOKSMAX_VIOLET_PILL_STYLE } from "@/lib/looksmaxing/content";
import type { Gender } from "@/lib/looksmaxing/profile";

export const LOOKSMAX_ONBOARDING_KEY = "rizz_looksmax_onboarding";

export interface LooksmaxOnboardingState {
  gender: Gender;
  referralCode: string | null;
  completedAt: string;
}

const PRIMARY_PILL_CLASS =
  `inline-flex min-h-[54px] sm:min-h-16 w-full cursor-pointer items-center justify-center gap-2 px-6 text-base ${LOOKSMAX_VIOLET_PILL_STYLE}`;

export function LooksmaxOnboarding() {
  const router = useRouter();
  const { messages, localizeHref } = useLanguage();
  const o = messages.looksmaxing.onboarding;
  const c = messages.common;
  const referralInputId = useId();
  const [step, setStep] = useState<1 | 2>(1);
  const [gender, setGender] = useState<Gender | null>(null);
  const [referralCode, setReferralCode] = useState("");
  const [navigating, setNavigating] = useState(false);

  const selectGender = (choice: Gender) => {
    setGender(choice);
    setStep(2);
  };

  const completeOnboarding = (codeValue: string) => {
    if (navigating) return;
    setNavigating(true);

    const payload: LooksmaxOnboardingState = {
      gender: gender ?? "male",
      referralCode: codeValue.trim() || null,
      completedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(LOOKSMAX_ONBOARDING_KEY, JSON.stringify(payload));
    } catch {
      /* Ignore private browsing storage restrictions */
    }

    router.push(localizeHref("/looksmaxing/app"));
  };

  const handleReferralSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    completeOnboarding(referralCode);
  };

  return (
    <div
      className="flex min-h-dvh w-full flex-col overflow-x-clip bg-[#0A0A0B] text-zinc-100 pb-[env(safe-area-inset-bottom)]"
      style={{ "--color-foreground": "#FAFAFA" } as React.CSSProperties}
    >
      {/* Top Progress Header */}
      <header className="mx-auto w-full max-w-[480px] px-4 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6 sm:pt-10">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {step === 1 ? (
            <Link
              href={localizeHref("/looksmaxing")}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-zinc-800 bg-[#111114] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowLeft size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span>{c.back}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-800 bg-[#111114] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowLeft size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span>{c.back}</span>
            </button>
          )}

          <div className="flex items-center gap-2.5">
            <span
              className="text-xs font-medium tracking-[0.14em] tabular-nums text-zinc-400"
              style={{ fontFamily: "var(--font-lm-mono), monospace" }}
              aria-label={`${o.stepAria} ${step} / 2`}
            >
              0{step} / 02
            </span>
            <LanguageSelector variant="dark" compact />
          </div>
        </div>

        {/* Two-Segment Horizontal Step Bar */}
        <div
          className="mt-5 grid grid-cols-2 gap-2"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={2}
          aria-valuenow={step}
          aria-label={o.progressAria}
        >
          <div className="h-1.5 rounded-full bg-zinc-50 transition-colors" />
          <div
            className={`h-1.5 rounded-full transition-colors ${
              step === 2 ? "bg-zinc-50" : "bg-zinc-800"
            }`}
          />
        </div>
      </header>

      {/* Active Onboarding Question */}
      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-between px-4 pt-6 pb-8 sm:px-6 sm:py-12">
        {step === 1 ? (
          <>
            <div>
              <h1
                className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl md:text-4xl"
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FAFAFA" }}
              >
                {o.chooseGender}
              </h1>
            </div>

            <div className="my-auto flex w-full flex-col gap-4 py-6 sm:gap-5 sm:py-10" role="group" aria-label={o.chooseGender}>
              {(["male", "female"] as const).map((option) => {
                const isSelected = gender === option;
                const label = option === "male" ? o.male : o.female;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectGender(option)}
                    className={`${PRIMARY_PILL_CLASS} ${
                      isSelected ? "border-white ring-2 ring-white/35" : "border-white/65"
                    }`}
                  >
                    <span>{label}</span>
                    {isSelected && (
                      <Check size={16} strokeWidth={2.25} className="shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="h-11" aria-hidden="true" />
          </>
        ) : (
          <form onSubmit={handleReferralSubmit} className="flex flex-1 flex-col justify-between">
            <div>
              <h1
                className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl md:text-4xl"
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif", color: "#FAFAFA" }}
              >
                {o.referralQuestion}
              </h1>
            </div>

            <div className="my-auto w-full py-6 sm:py-10">
              <label htmlFor={referralInputId} className="sr-only">
                {o.referralLabel}
              </label>
              <input
                id={referralInputId}
                type="text"
                value={referralCode}
                onChange={(event) => setReferralCode(event.target.value)}
                placeholder="jX7yT2"
                autoComplete="off"
                autoCapitalize="characters"
                maxLength={32}
                className="min-h-14 w-full rounded-2xl border border-zinc-800 bg-[#141418] px-5 text-base font-medium tracking-wide text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-[#9E32FF] focus:outline-none"
              />
              <p className="mt-3 text-center text-sm text-zinc-400">
                {o.referralHint}
              </p>
            </div>

            <div className="flex flex-col items-center gap-2.5 pt-4">
              <button
                type="submit"
                disabled={navigating}
                className={`${PRIMARY_PILL_CLASS} border-white/65 disabled:opacity-60`}
              >
                <span>{c.continueBtn}</span>
                <ArrowRight size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                disabled={navigating}
                onClick={() => completeOnboarding("")}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full px-6 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {c.skip}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
