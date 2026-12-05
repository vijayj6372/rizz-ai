"use client";

import React from "react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { Heart, Sparkles, ShieldCheck, Flame, Users, Zap, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

export default function AboutPage() {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel="Home"
      narrow
      title="About RizzAI"
      subtitle="The digital dating wingman and modern connection companion"
    >
      <div className="flex flex-col gap-8 pb-12">
        {/* Intro Card */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[var(--border)] shadow-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0F2] text-[#FF5B72] text-[12px] font-bold uppercase tracking-wider mb-4 border border-[#FFE0E5]">
            <Sparkles size={14} />
            <span>AI Dating Companion</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mb-4">
            Making dating conversations more confident, playful, and genuine.
          </h2>

          <p className="text-[15px] text-[var(--foreground-secondary)] leading-relaxed m-0">
            RizzAI was born out of a simple observation: modern dating apps give you infinite choices, but very little guidance. Whether you're stuck on what to say after matching on Tinder, Hinge, or Bumble, wondering how to frame a clever icebreaker, or just exploring your personal grooming and style aesthetic, RizzAI provides intuitive tools designed to spark chemistry.
          </p>
        </section>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-[var(--border)] rounded-2xl p-6 shadow-xs flex flex-col gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0F2] text-[#FF5B72] flex items-center justify-center mb-1">
              <Heart size={20} />
            </div>
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">Love & Compatibility</h3>
            <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
              Explore name vibrations, astrological synergy, and personalized date night ideas with our deterministic love algorithm.
            </p>
          </div>

          <div className="bg-white border border-[var(--border)] rounded-2xl p-6 shadow-xs flex flex-col gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#F59E0B] flex items-center justify-center mb-1">
              <Flame size={20} />
            </div>
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">FireFun Chemistry</h3>
            <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
              Calculate marriage odds, identify who falls first, and enjoy savage AI reality checks designed for friendly entertainment.
            </p>
          </div>

          <div className="bg-white border border-[var(--border)] rounded-2xl p-6 shadow-xs flex flex-col gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#F4F0FF] text-[#A18BFF] flex items-center justify-center mb-1">
              <Users size={20} />
            </div>
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">AI Wingman & Pickup Lines</h3>
            <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
              Context-aware reply generation and a curated library of over 1,000 smooth, funny, and flirty conversation starters.
            </p>
          </div>

          <div className="bg-white border border-[var(--border)] rounded-2xl p-6 shadow-xs flex flex-col gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#EBF8F2] text-[#2E9B71] flex items-center justify-center mb-1">
              <ShieldCheck size={20} />
            </div>
            <h3 className="text-[16px] font-bold text-[var(--foreground)] m-0">Privacy by Design</h3>
            <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
              Your calculations and photo analyses stay local in your browser memory. We never save, store, or sell your private conversations.
            </p>
          </div>
        </div>

        {/* Mission Card */}
        <section className="bg-gradient-to-r from-[#FF5B72]/10 via-[#A18BFF]/10 to-white border border-[var(--border)] rounded-3xl p-8 sm:p-10 text-center">
          <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">Our Mission</h3>
          <p className="text-[14px] text-[var(--foreground-secondary)] leading-relaxed max-w-md mx-auto mb-6">
            To bring confidence, playfulness, and genuine connection into modern digital relationships.
          </p>

          <Link
            href="/upload-screenshot"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5B72] text-white font-bold text-[14px] shadow-sm hover:shadow-md transition-all text-decoration-none"
          >
            <span>Try AI Wingman</span>
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </PageLayout>
  );
}
