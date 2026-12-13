"use client";

import React from "react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { Heart, SlidersHorizontal, ShieldCheck, Flame, Users, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { messages, localizeHref } = useLanguage();
  const ab = messages.pages.about;
  const c = messages.common;
  const cardIcons = [
    <Heart key="heart" size={18} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" aria-hidden="true" />,
    <Flame key="flame" size={18} strokeWidth={1.75} className="shrink-0 text-[#F59E0B]" aria-hidden="true" />,
    <Users key="users" size={18} strokeWidth={1.75} className="shrink-0 text-zinc-700" aria-hidden="true" />,
    <ShieldCheck key="shield" size={18} strokeWidth={1.75} className="shrink-0 text-[#2E9B71]" aria-hidden="true" />,
  ];

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel={c.home}
      narrow
      title={ab.title}
      subtitle={ab.subtitle}
    >
      <div className="flex flex-col gap-8 pb-12">
        {/* Intro Card */}
        <section className="bg-white rounded-2xl p-6 sm:p-10 border border-zinc-200">
          <div className="inline-flex items-center gap-2 text-[#FF5B72] text-[12px] font-bold uppercase tracking-wider mb-3">
            <SlidersHorizontal size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>{ab.eyebrow}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mb-4">
            {ab.headline}
          </h2>

          <p className="text-[15px] text-[var(--foreground-secondary)] leading-relaxed m-0">
            {ab.body}
          </p>
        </section>

        {/* Feature Cards Grid */}
        <div className={`grid grid-cols-1 ${ab.cards.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"} gap-4`}>
          {ab.cards.map((card, idx) => (
            <div key={card.title} className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col gap-2">
              <h3 className="inline-flex items-center gap-2 text-[16px] font-bold text-[var(--foreground)] m-0">
                {cardIcons[idx % cardIcons.length]}
                <span>{card.title}</span>
              </h3>
              <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mission Card */}
        <section className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 sm:p-10 text-center">
          <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">{ab.missionTitle}</h3>
          <p className="text-[14px] text-[var(--foreground-secondary)] leading-relaxed max-w-md mx-auto mb-6">
            {ab.missionDesc}
          </p>

          <Link
            href={localizeHref("/upload-screenshot")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5B72] text-white font-bold text-[14px] shadow-sm hover:shadow-md transition-all text-decoration-none"
          >
            <span>{ab.tryWingmanBtn}</span>
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </PageLayout>
  );
}
