"use client";

import { Cookie, HardDrive, Settings } from "lucide-react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";

export default function CookiesPage() {
  const { messages, localizeHref } = useLanguage();
  const ck = messages.pages.cookies;
  const c = messages.common;
  const sectionIcons = [
    <Cookie key="cookie" size={16} className="text-[#F59E0B]" aria-hidden="true" />,
    <HardDrive key="drive" size={16} className="text-[#3B82F6]" aria-hidden="true" />,
    <Settings key="settings" size={16} className="text-[#A18BFF]" aria-hidden="true" />,
  ];

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel={c.home}
      narrow
      title={ck.title}
      subtitle={ck.subtitle}
    >
      <div className="flex flex-col gap-6 pb-12 text-[14px] text-[var(--foreground-secondary)] leading-relaxed">
        <div className="bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--border)]">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#F59E0B] flex items-center justify-center">
              <Cookie size={22} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-[var(--foreground)] m-0">{ck.infoTitle}</h2>
              <span className="text-[12px] text-[var(--muted)]">{ck.lastUpdated}</span>
            </div>
          </div>

          {ck.sections.map((section, idx) => (
            <section key={section.title} className="flex flex-col gap-2">
              <h3 className="flex items-center gap-2 text-[16px] font-bold text-[var(--foreground)] m-0">
                {sectionIcons[idx % sectionIcons.length]}
                <span>{section.title}</span>
              </h3>
              <p className="m-0 text-[13.5px]">
                {section.body}
              </p>
            </section>
          ))}

          <p className="m-0 pt-2 border-t border-[var(--border)] text-[13px] text-[var(--muted)]">
            {ck.privacyPrefix}{" "}
            <Link className="font-bold text-[#FF5B72] hover:underline" href={localizeHref("/privacy")}>
              {ck.privacyLink}
            </Link>
            {ck.privacySuffix}
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
