"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  Flame,
  MessageSquare,
  Wand2,
  Award,
  Heart,
  Eye,
  Skull,
  Zap,
  Gamepad2,
  Rocket,
  Smartphone,
  Wine,
  GlassWater,
} from "lucide-react";
import { playClickSound } from "@/lib/sound";

interface ToolItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  badgeVariant: "primary" | "secondary" | "success" | "warning" | "destructive";
  icon: React.ReactNode;
  href: string;
  actionText: string;
}

interface CategoryGroup {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  tools: ToolItem[];
}

const CATEGORIES: CategoryGroup[] = [
  {
    id: "ai-dating",
    name: "AI Dating & Chat",
    description: "Conversation generators and screenshot analyzers to win over any match.",
    icon: <MessageSquare className="w-5 h-5 text-primary" />,
    tools: [
      {
        id: "ai-wingman",
        title: "AI Wingman",
        description: "Upload chat screenshots from Tinder, Bumble, or Hinge for witty context-aware replies.",
        badge: "Most Popular",
        badgeVariant: "primary",
        icon: <MessageSquare className="w-5 h-5 text-primary" />,
        href: "/upload-screenshot",
        actionText: "Try AI Wingman",
      },
      {
        id: "pickup-lines",
        title: "Pickup Line Generator",
        description: "1,000+ smooth, funny, bold, and cheesy openers tailored to break the ice instantly.",
        badge: "1,000+ Lines",
        badgeVariant: "secondary",
        icon: <Wine className="w-5 h-5 text-secondary" />,
        href: "/pickup-line",
        actionText: "Generate Lines",
      },
      {
        id: "screenshot-replies",
        title: "Screenshot Reply Assistant",
        description: "Generate responses across 3 spiciness levels from mild flirt to savage confidence.",
        badge: "Instant Scan",
        badgeVariant: "success",
        icon: <Smartphone className="w-5 h-5 text-success" />,
        href: "/upload-screenshot",
        actionText: "Scan Screenshot",
      },
    ],
  },
  {
    id: "looks-style",
    name: "Looks & Style",
    description: "Aesthetics ratings, facial symmetry analysis, and brutal honest feedback.",
    icon: <Eye className="w-5 h-5 text-secondary" />,
    tools: [
      {
        id: "looksmaxing",
        title: "Looksmaxing AI",
        description: "PSL scale face rating, canthal tilt detection, and jawline geometry proportions.",
        badge: "Trending",
        badgeVariant: "secondary",
        icon: <Award size={18} strokeWidth={1.75} className="shrink-0 text-secondary" />,
        href: "/looksmaxing",
        actionText: "Rate My Face",
      },
      {
        id: "glowup-guide",
        title: "Glow-up Guide & Tips",
        description: "Actionable roadmap: haircut suggestions, skincare habits, and grooming routines.",
        badge: "Action Guide",
        badgeVariant: "success",
        icon: <Wand2 size={18} strokeWidth={1.75} className="shrink-0 text-success" />,
        href: "/looksmaxing/tips",
        actionText: "View Glow-up Tips",
      },
      {
        id: "roast-selfie",
        title: "Roast My Selfie",
        description: "Hilariously brutal honest AI roasting with genuine constructive makeover advice.",
        badge: "Viral Hit",
        badgeVariant: "warning",
        icon: <Skull className="w-5 h-5 text-warning" />,
        href: "/roast-my-selfie",
        actionText: "Roast Me",
      },
      {
        id: "rate-crush",
        title: "Rate My Crush",
        description: "Analyze crush photos for attraction score, partner potential, and compatibility verdict.",
        badge: "Fun Scanner",
        badgeVariant: "destructive",
        icon: <Heart className="w-5 h-5 text-accent" />,
        href: "/rate-my-crush",
        actionText: "Rate Crush",
      },
    ],
  },
  {
    id: "love-compatibility",
    name: "Love & Compatibility",
    description: "Calculate relationship chemistry, astrology signs, and love languages.",
    icon: <Heart className="w-5 h-5 text-accent" />,
    tools: [
      {
        id: "love-test",
        title: "Love Test & Name Match",
        description: "Combined name chemistry test, astrology harmony, and marriage timeline forecast.",
        badge: "Top Chemistry",
        badgeVariant: "destructive",
        icon: <Heart className="w-5 h-5 text-accent" />,
        href: "/lovetest",
        actionText: "Test Love Score",
      },
      {
        id: "lovelife-calculator",
        title: "LoveLife Compatibility",
        description: "Radar chart compatibility: communication style, love languages, and ideal dates.",
        badge: "Deep Analysis",
        badgeVariant: "primary",
        icon: <Flame className="w-5 h-5 text-primary" />,
        href: "/lovelife",
        actionText: "Calculate LoveLife",
      },
    ],
  },
  {
    id: "entertainment",
    name: "Entertainment & Games",
    description: "Interactive party games, couple questions, and face-off battles.",
    icon: <Flame className="w-5 h-5 text-warning" />,
    tools: [
      {
        id: "couple-games",
        title: "Couple Games & Quizzes",
        description: "Truth or Dare, 100 deep questions, radar charts, and at-home date night ideas.",
        badge: "89+ Games",
        badgeVariant: "primary",
        icon: <Gamepad2 className="w-5 h-5 text-primary" />,
        href: "/couple-games",
        actionText: "Play Couple Games",
      },
      {
        id: "firefun-ai",
        title: "FireFun AI Chemistry",
        description: "Marriage odds, relationship analyzer, who falls first & savage ex roasts.",
        badge: "Chemistry",
        badgeVariant: "destructive",
        icon: <Flame className="w-5 h-5 text-accent" />,
        href: "/firefun",
        actionText: "Analyze Chemistry",
      },
      {
        id: "hot-or-not",
        title: "Hot or Not Face-Off",
        description: "Upload two photos to compare facial scores and settle friend rivalries instantly.",
        badge: "Face Off",
        badgeVariant: "warning",
        icon: <Zap className="w-5 h-5 text-warning" />,
        href: "/hot-or-not",
        actionText: "Start Face-Off",
      },
      {
        id: "all-features",
        title: "Features Directory",
        description: "Browse the complete directory of all 10+ dating AI tools, tests, and games.",
        badge: "All Tools",
        badgeVariant: "secondary",
        icon: <Rocket className="w-5 h-5 text-secondary" />,
        href: "/fun-features",
        actionText: "Browse All Tools",
      },
    ],
  },
];

export function ToolDiscoveryGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const displayedCategories =
    activeCategory === "all"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="tools" className="py-20 lg:py-28 bg-background-alt">
      <div className="container-default">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="badge-primary inline-flex items-center gap-2 mb-4">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">TOOL DIRECTORY</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight">
            Explore all <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">RizzAI tools.</span>
          </h2>
          <p className="text-lg text-foreground-muted leading-relaxed">
            Everything you need to navigate modern dating with confidence, charm, and humor.
            Choose a category to get started.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto mb-14" role="group" aria-label="Filter tools by category">
          <button
            onClick={() => {
              playClickSound();
              setActiveCategory("all");
            }}
            className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer border ${
              activeCategory === "all"
                ? "bg-foreground text-background border-foreground shadow-sm"
                : "bg-surface text-foreground-muted border-border hover:border-foreground/30"
            }`}
            aria-pressed={activeCategory === "all"}
          >
            All Tools ({CATEGORIES.reduce((acc, cat) => acc + cat.tools.length, 0)})
          </button>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  playClickSound();
                  setActiveCategory(cat.id);
                }}
                className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-foreground text-background border-foreground shadow-sm"
                    : "bg-surface text-foreground-muted border-border hover:border-foreground/30"
                }`}
                aria-pressed={isActive}
              >
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Grouped Category Sections */}
        <div className="flex flex-col gap-14 max-w-5xl mx-auto">
          {displayedCategories.map((cat) => (
            <div key={cat.id} className="flex flex-col gap-5">
              {/* Category Subheader */}
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-border flex items-center justify-center shadow-sm">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-[18px] font-extrabold text-foreground m-0">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-foreground-muted m-0 hidden sm:block">
                      {cat.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" role="list" aria-label={`${cat.name} tools`}>
                {cat.tools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    onClick={() => playClickSound()}
                    className="card-interactive p-6 flex flex-col justify-between text-decoration-none group"
                    role="listitem"
                  >
                    <div>
                      {/* Card Top: Icon & Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-background-alt border border-border flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                          {tool.icon}
                        </div>
                        <span className={`badge-${tool.badgeVariant} text-[11px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider`}>
                          {tool.badge}
                        </span>
                      </div>

                      {/* Card Content */}
                      <h4 className="text-[17px] font-extrabold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
                        {tool.title}
                      </h4>
                      <p className="text-[13px] text-foreground-muted leading-relaxed mb-6 font-normal">
                        {tool.description}
                      </p>
                    </div>

                    {/* Card Action Link */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/70 text-[13px] font-extrabold text-foreground group-hover:text-primary transition-colors">
                      <span>{tool.actionText}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
