"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Camera,
  Heart,
  Wand2,
  Flame,
  Users,
  Compass,
  ArrowRight,
  Award,
  MessageSquare,
  Zap,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";

const TOOL_ICONS: Record<string, React.ReactNode> = {
  "/upload-screenshot": <MessageSquare size={20} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" />,
  "/pickup-line": <Wand2 size={20} strokeWidth={1.75} className="shrink-0 text-[#F59E0B]" />,
  "/roast-my-selfie": <Camera size={20} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" />,
  "/rate-my-crush": <Heart size={20} strokeWidth={1.75} className="shrink-0 text-[#EC4899]" />,
  "/hot-or-not": <Users size={20} strokeWidth={1.75} className="shrink-0 text-[#F59E0B]" />,
  "/looksmaxing": <Award size={20} strokeWidth={1.75} className="shrink-0 text-[#2E9B71]" />,
  "/looksmaxing/tips": <Zap size={20} strokeWidth={1.75} className="shrink-0 text-[#3B82F6]" />,
  "/lovetest": <Heart size={20} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" />,
  "/firefun": <Flame size={20} strokeWidth={1.75} className="shrink-0 text-[#F59E0B]" />,
  "/lovelife": <Heart size={20} strokeWidth={1.75} className="shrink-0 text-[#EC4899]" />,
  "/couple-games": <Compass size={20} strokeWidth={1.75} className="shrink-0 text-[#8B5CF6]" />,
};

export default function FunFeaturesPage() {
  const { messages, localizeHref } = useLanguage();
  const ff = messages.funFeatures;
  const c = messages.common;
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: ff.categories.all },
    { id: "dating", label: ff.categories.dating },
    { id: "looks", label: ff.categories.looks },
    { id: "love", label: ff.categories.love },
    { id: "games", label: ff.categories.games },
  ];

  const filteredTools =
    activeFilter === "all"
      ? ff.tools
      : ff.tools.filter((tool) => tool.category === activeFilter);

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel={c.home}
      title={ff.title}
      subtitle={ff.subtitle}
    >
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[var(--border)]">
        {categories.map((cat) => {
          const isActive = activeFilter === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                isActive
                  ? "bg-[var(--foreground)] text-white shadow-sm"
                  : "bg-white text-[var(--foreground)] border border-[var(--border)] hover:border-gray-300"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Directory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <Link
            key={tool.id}
            href={localizeHref(tool.href)}
            className="group flex flex-col justify-between p-6 rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 transition-colors duration-200 text-decoration-none"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-[10.5px] font-extrabold text-[var(--muted)] uppercase tracking-wider">
                  {tool.subtitle}
                </span>
                <span
                  className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full text-white shrink-0"
                  style={{ backgroundColor: tool.badgeColor }}
                >
                  {tool.badge}
                </span>
              </div>

              <h2 className="inline-flex items-center gap-2 text-[19px] font-extrabold text-[var(--foreground)] group-hover:text-[#FF5B72] transition-colors mb-2 tracking-tight">
                {TOOL_ICONS[tool.href] || <Compass size={20} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" />}
                <span>{tool.title}</span>
              </h2>

              <p className="text-[13.5px] text-[var(--foreground-secondary)] leading-relaxed m-0">
                {tool.desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-200 flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#FF5B72]">
                {ff.openExperience}
              </span>
              <ArrowRight size={16} strokeWidth={1.75} className="shrink-0 text-zinc-500 group-hover:text-[#FF5B72] group-hover:translate-x-0.5 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
