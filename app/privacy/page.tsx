"use client";

import React from "react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { ShieldCheck, Lock, EyeOff, Server } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { messages, localizeHref } = useLanguage();
  const p = messages.pages.privacy;
  const c = messages.common;

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel={c.home}
      narrow
      title={p.title}
      subtitle={p.subtitle}
    >
      <div className="flex flex-col gap-6 pb-12 text-[14px] text-[var(--foreground-secondary)] leading-relaxed">
        <div className="bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--border)]">
            <div className="w-10 h-10 rounded-xl bg-[#EBF8F2] text-[#2E9B71] flex items-center justify-center">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-[var(--foreground)] m-0">{p.guaranteeTitle}</h2>
              <span className="text-[12px] text-[var(--muted)]">{p.effectiveDate}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <Lock size={16} className="text-[#FF5B72]" />
              <span>{p.s1Title}</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              {p.s1Body}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <EyeOff size={16} className="text-[#A18BFF]" />
              <span>{p.s2Title}</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              {p.s2Body}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
              <Server size={16} className="text-[#F59E0B]" />
              <span>{p.s3Title}</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              {p.s3Body}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">
              {p.s4Title}
            </h3>
            <p className="m-0 text-[13.5px]">
              {p.s4BodyPrefix}{" "}
              <Link href={localizeHref("/contact")} className="text-[#FF5B72] hover:underline font-bold">
                {p.s4ContactLink}
              </Link>
              {p.s4BodySuffix}
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
