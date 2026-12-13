"use client";

import React from "react";
import { PageLayout } from "@/components/PageLayout";
import { FileText, Compass, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsPage() {
  const { messages } = useLanguage();
  const tm = messages.pages.terms;
  const c = messages.common;
  const sectionIcons = [
    <Compass key="compass" size={16} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" aria-hidden="true" />,
    <AlertCircle key="alert" size={16} className="text-[#F59E0B]" />,
  ];

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel={c.home}
      narrow
      title={tm.title}
      subtitle={tm.subtitle}
    >
      <div className="flex flex-col gap-6 pb-12 text-[14px] text-[var(--foreground-secondary)] leading-relaxed">
        <div className="bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-zinc-200">
            <FileText size={20} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />
            <div>
              <h2 className="text-[17px] font-bold text-[var(--foreground)] m-0">{tm.agreementTitle}</h2>
              <span className="text-[12px] text-[var(--muted)]">{tm.lastUpdated}</span>
            </div>
          </div>

          {tm.sections.map((section, idx) => (
            <div key={section.title} className="flex flex-col gap-2">
              <h3 className="text-[16px] font-bold text-[var(--foreground)] flex items-center gap-2 m-0">
                {sectionIcons[idx] ?? null}
                <span>{section.title}</span>
              </h3>
              <p className="m-0 text-[13.5px]">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
