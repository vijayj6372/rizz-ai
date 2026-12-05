"use client";

import React from "react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { ShieldCheck, Lock, EyeOff, Server } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

export default function PrivacyPage() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel="Home"
      narrow
      title={t.privacyPolicy || "Privacy Policy"}
      subtitle="How RizzAI protects your conversations, photos, and personal data"
    >
      <div className="flex flex-col gap-6 pb-12 text-[14px] text-[var(--foreground-secondary)] leading-relaxed">
        <div className="bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--border)]">
            <div className="w-10 h-10 rounded-xl bg-[#EBF8F2] text-[#2E9B71] flex items-center justify-center">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-[var(--foreground)] m-0">Zero Permanent Storage Guarantee</h2>
              <span className="text-[12px] text-[var(--muted)]">Effective & updated: 2026</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <Lock size={16} className="text-[#FF5B72]" />
              <span>1. Commitment to Privacy</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              RizzAI operates under a strict privacy-first principle. We believe that dating advice, flirting practice, and screenshot analyses should remain completely confidential.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <EyeOff size={16} className="text-[#A18BFF]" />
              <span>2. Local Processing of Screenshots & Photos</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              When you upload a chat screenshot or facial photo to tools such as AI Wingman, Looksmaxing, Roast My Selfie, or Hot or Not, your images are rendered and analyzed in temporary browser memory. We do not store, archive, or sell your personal images or chat logs.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <Server size={16} className="text-[#F59E0B]" />
              <span>3. Local Storage for Preferences</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              We use your browser's standard <code>localStorage</code> to store non-sensitive preferences (such as your chosen language and past game high scores) so your settings persist between sessions. This data never leaves your device and can be cleared anytime in your browser settings.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">
              4. Contact Regarding Privacy
            </h3>
            <p className="m-0 text-[13.5px]">
              If you have any questions regarding data handling or privacy protocols, feel free to contact us via our{" "}
              <Link href="/contact" className="text-[#FF5B72] hover:underline font-bold">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
