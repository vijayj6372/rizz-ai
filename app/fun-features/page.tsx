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
  Smile,
  Award,
  MessageSquare,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";

interface ToolItem {
  id: string;
  category: "all" | "dating" | "looks" | "love" | "games";
  title: string;
  subtitle: string;
  desc: string;
  badge: string;
  badgeColor: string;
  icon: React.ReactNode;
  href: string;
}

const ALL_TOOLS: ToolItem[] = [
  {
    id: "upload-screenshot",
    category: "dating",
    title: "AI Wingman",
    subtitle: "SCREENSHOT REPLY GENERATOR",
    desc: "Upload a chat screenshot or paste text from Tinder, Hinge, or Bumble for context-aware charismatic replies.",
    badge: "Flagship",
    badgeColor: "#FF5B72",
    icon: <MessageSquare size={20} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" />,
    href: "/upload-screenshot",
  },
  {
    id: "pickup-line",
    category: "dating",
    title: "Pickup Line Generator",
    subtitle: "AI ICEBREAKERS & RIZZ LINES",
    desc: "1,000+ smooth, funny, flirty, and cheesy conversation starters tailored for modern dating apps.",
    badge: "Popular",
    badgeColor: "#F59E0B",
    icon: <Wand2 size={20} strokeWidth={1.75} className="shrink-0 text-[#F59E0B]" />,
    href: "/pickup-line",
  },
  {
    id: "roast-my-selfie",
    category: "looks",
    title: "Roast My Selfie",
    subtitle: "SAVAGE MODE · NO MERCY",
    desc: "Upload a photo and get brutally honest or hilarious AI feedback on your styling and selfie angle.",
    badge: "Viral",
    badgeColor: "#FF5B72",
    icon: <Camera size={20} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" />,
    href: "/roast-my-selfie",
  },
  {
    id: "rate-my-crush",
    category: "looks",
    title: "Rate My Crush",
    subtitle: "HONEST RATING · 1–10",
    desc: "Find out how attractive they are according to AI keypoints and get tailored flirting advice.",
    badge: "Hot",
    badgeColor: "#EC4899",
    icon: <Heart size={20} strokeWidth={1.75} className="shrink-0 text-[#EC4899]" />,
    href: "/rate-my-crush",
  },
  {
    id: "hot-or-not",
    category: "games",
    title: "Hot or Not Head-to-Head",
    subtitle: "COMPARE 2 PICS · WHO WINS?",
    desc: "Battle two photos side-by-side across facial symmetry, jawline, eye shape, and vibe metrics.",
    badge: "Top Pick",
    badgeColor: "#F59E0B",
    icon: <Users size={20} strokeWidth={1.75} className="shrink-0 text-[#F59E0B]" />,
    href: "/hot-or-not",
  },
  {
    id: "looksmaxing",
    category: "looks",
    title: "Looksmaxing AI",
    subtitle: "PSL SCALE & SYMMETRY RATING",
    desc: "Scan facial geometry, canthal tilt, and jaw angles with personalized daily glow-up roadmaps.",
    badge: "Science",
    badgeColor: "#2E9B71",
    icon: <Award size={20} strokeWidth={1.75} className="shrink-0 text-[#2E9B71]" />,
    href: "/looksmaxing",
  },
  {
    id: "looksmaxing-tips",
    category: "looks",
    title: "200+ Looksmaxing Tips",
    subtitle: "GLOW-UP GUIDE · LEVEL UP FAST",
    desc: "Science-backed library of grooming, skincare, haircut, posture, and style optimizations.",
    badge: "Guide",
    badgeColor: "#3B82F6",
    icon: <Zap size={20} strokeWidth={1.75} className="shrink-0 text-[#3B82F6]" />,
    href: "/looksmaxing/tips",
  },
  {
    id: "lovetest",
    category: "love",
    title: "Love Test Compatibility",
    subtitle: "ASTROLOGY & ROMANCE SCORE",
    desc: "Deterministic compatibility test calculating romantic vibes, astrology signs, and date ideas.",
    badge: "Romance",
    badgeColor: "#FF5B72",
    icon: <Heart size={20} strokeWidth={1.75} className="shrink-0 text-[#FF5B72]" />,
    href: "/lovetest",
  },
  {
    id: "firefun",
    category: "love",
    title: "FireFun AI Analyzer",
    subtitle: "RELATIONSHIP RADAR & SOULMATES",
    desc: "Marriage odds, who falls first, who loves more, relationship dynamics, and funny ex roasts.",
    badge: "Deep",
    badgeColor: "#F59E0B",
    icon: <Flame size={20} strokeWidth={1.75} className="shrink-0 text-[#F59E0B]" />,
    href: "/firefun",
  },
  {
    id: "lovelife",
    category: "love",
    title: "LoveLife Predictor",
    subtitle: "MARRIAGE & CHILDREN FORECAST",
    desc: "Predict your exact wedding timeline, soulmate meeting, and future children forecast.",
    badge: "Future",
    badgeColor: "#EC4899",
    icon: <Heart size={20} strokeWidth={1.75} className="shrink-0 text-[#EC4899]" />,
    href: "/lovelife",
  },
];

export default function FunFeaturesPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Experiences" },
    { id: "dating", label: "AI Dating" },
    { id: "looks", label: "Looks & Grooming" },
    { id: "love", label: "Love & Compatibility" },
    { id: "games", label: "Games & Battles" },
  ];

  const filteredTools =
    activeFilter === "all"
      ? ALL_TOOLS
      : ALL_TOOLS.filter((t) => t.category === activeFilter);

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel="Home"
      title="Dating & Entertainment Hub"
      subtitle="Explore the complete collection of viral couple games, rating tools, and AI assistants"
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
            href={tool.href}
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
                {tool.icon}
                <span>{tool.title}</span>
              </h2>

              <p className="text-[13.5px] text-[var(--foreground-secondary)] leading-relaxed m-0">
                {tool.desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-200 flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#FF5B72]">
                Open Experience
              </span>
              <ArrowRight size={16} strokeWidth={1.75} className="shrink-0 text-zinc-500 group-hover:text-[#FF5B72] group-hover:translate-x-0.5 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
