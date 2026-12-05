"use client";

import React from "react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { FileText, Sparkles, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

export default function TermsPage() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel="Home"
      narrow
      title={t.termsTitle || "Terms of Service"}
      subtitle="Terms and guidelines for using RizzAI tools and features"
    >
      <div className="flex flex-col gap-6 pb-12 text-[14px] text-[var(--foreground-secondary)] leading-relaxed">
        <div className="bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--border)]">
            <div className="w-10 h-10 rounded-xl bg-[#F4F0FF] text-[#A18BFF] flex items-center justify-center">
              <FileText size={22} />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-[var(--foreground)] m-0">Terms & User Agreement</h2>
              <span className="text-[12px] text-[var(--muted)]">Last updated: 2026</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <Sparkles size={16} className="text-[#FF5B72]" />
              <span>1. Entertainment & Dating Assistance</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              RizzAI tools, pickup lines, looksmaxing calculations, and compatibility tests are provided for dating assistance, confidence building, and entertainment. They should be used with good judgment and mutual respect.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <AlertCircle size={16} className="text-[#F59E0B]" />
              <span>2. Respectful & Responsible Usage</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              Users agree not to use generated content to harass, demean, impersonate, or spam other individuals on dating apps or social networks. RizzAI encourages authentic, respectful flirting.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">
              3. Intellectual Property
            </h3>
            <p className="m-0 text-[13.5px]">
              All original visual assets, logos, software algorithms, and UI designs are proprietary property of RizzAI.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">
              4. Service Availability
            </h3>
            <p className="m-0 text-[13.5px]">
              We continually improve and update RizzAI. We reserve the right to modify or enhance tool features to deliver the best user experience.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
