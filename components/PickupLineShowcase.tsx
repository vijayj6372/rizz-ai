"use client";

import React, { useState, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  RefreshCw,
  Flame,
  Heart,
  Smile,
  Zap,
  Wine,
  Laugh,
  Lips,
  Cheese,
  Zap as ZapIcon,
} from "lucide-react";
import { flirtyLines, poeticLines, boldSexyLines } from "@/data/pickupLines";
import { playClickSound } from "@/lib/sound";

type LineStyle = "smooth" | "funny" | "flirty" | "cheesy" | "creative";

interface StyleDefinition {
  id: LineStyle;
  label: string;
  icon: React.ReactNode;
  desc: string;
  badgeVariant: "primary" | "secondary" | "success" | "warning" | "destructive";
}

const STYLES: StyleDefinition[] = [
  {
    id: "smooth",
    label: "Smooth",
    icon: <Wine className="w-4 h-4" aria-hidden="true" />,
    desc: "Suave & poetic",
    badgeVariant: "secondary",
  },
  {
    id: "funny",
    label: "Funny",
    icon: <Laugh className="w-4 h-4" aria-hidden="true" />,
    desc: "Lighthearted banter",
    badgeVariant: "warning",
  },
  {
    id: "flirty",
    label: "Flirty",
    icon: <Lips className="w-4 h-4" aria-hidden="true" />,
    desc: "Romantic tension",
    badgeVariant: "primary",
  },
  {
    id: "cheesy",
    label: "Cheesy",
    icon: <Cheese className="w-4 h-4" aria-hidden="true" />,
    desc: "Adorable eye-rollers",
    badgeVariant: "destructive",
  },
  {
    id: "creative",
    label: "Creative",
    icon: <Sparkles className="w-4 h-4" aria-hidden="true" />,
    desc: "Unconventional openers",
    badgeVariant: "success",
  },
];

export function PickupLineShowcase() {
  const [activeStyle, setActiveStyle] = useState<LineStyle>("smooth");
  const [copied, setCopied] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  // Pick lines according to style
  const currentLine = useMemo(() => {
    let pool = flirtyLines;
    if (activeStyle === "smooth") pool = poeticLines;
    else if (activeStyle === "creative") pool = boldSexyLines;
    else if (activeStyle === "cheesy") pool = flirtyLines.slice(0, 40);
    else if (activeStyle === "funny") pool = flirtyLines.slice(40, 100);

    const index = (shuffleKey + 7) % pool.length;
    return pool[index] || pool[0];
  }, [activeStyle, shuffleKey]);

  const handleShuffle = useCallback(() => {
    playClickSound();
    setShuffleKey((prev) => prev + 1);
    setCopied(false);
  }, []);

  const handleCopy = useCallback(async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(currentLine);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = currentLine;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [currentLine]);

  const activeStyleDef = STYLES.find((s) => s.id === activeStyle) || STYLES[0];

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container-default">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="badge-primary inline-flex items-center gap-2 mb-4">
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">PICKUP LINE GENERATOR</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight">
            Find the right words to{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">break the ice.</span>
          </h2>
          <p className="text-[17px] text-foreground-muted leading-relaxed">
            Never get left on "read". Choose a mood and let RizzAI generate openers
            that guarantee a reply on Tinder, Bumble, or in person.
          </p>
        </div>

        {/* Style Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto mb-8" role="radiogroup" aria-label="Select pickup line style">
          {STYLES.map((style) => {
            const isActive = activeStyle === style.id;
            return (
              <button
                key={style.id}
                onClick={() => {
                  playClickSound();
                  setActiveStyle(style.id);
                  setCopied(false);
                }}
                role="radio"
                aria-checked={isActive}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-[14px] font-bold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-foreground text-background border-foreground shadow-md scale-105"
                    : "bg-surface text-foreground-muted border-border hover:border-foreground/30"
                }`}
              >
                {style.icon}
                <span>{style.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Line Display Box */}
        <div className="max-w-3xl mx-auto">
          <div className="card-elevated p-6 sm:p-10 text-center relative overflow-hidden">
            {/* Top Style Badge & Stats */}
            <div className="flex items-center justify-between pb-6 border-b border-border mb-8">
              <div className="flex items-center gap-2">
                <span className={`badge-${activeStyleDef.badgeVariant} text-xs font-extrabold uppercase tracking-wider`}>
                  {activeStyleDef.icon} {activeStyleDef.label} Style
                </span>
                <span className="text-xs font-semibold text-foreground-muted hidden sm:inline">
                  • {activeStyleDef.desc}
                </span>
              </div>

              <div className="text-xs font-bold text-success flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Verified High Reply Rate</span>
              </div>
            </div>

            {/* The Main Line */}
            <div className="min-h-[120px] flex items-center justify-center px-4 mb-8">
              <blockquote className="text-[20px] sm:text-[26px] font-extrabold text-foreground leading-snug tracking-tight m-0">
                "{currentLine}"
              </blockquote>
            </div>

            {/* Actions Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-border">
              <button
                onClick={handleCopy}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-[14px] font-extrabold transition-all cursor-pointer border-none ${
                  copied
                    ? "btn-success"
                    : "btn-primary"
                }`}
                aria-label={copied ? "Copied to clipboard" : "Copy this line to clipboard"}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy This Line</span>
                  </>
                )}
              </button>

              <button
                onClick={handleShuffle}
                className="w-full sm:w-auto btn-secondary"
                aria-label="Generate another pickup line"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Generate Another</span>
              </button>

              <Link
                href="/pickup-line"
                onClick={() => playClickSound()}
                className="w-full sm:w-auto btn-ghost"
              >
                <span>View All 1,000+ Lines</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
