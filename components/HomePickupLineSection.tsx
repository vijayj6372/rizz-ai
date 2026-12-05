"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Copy, Check, RefreshCw, ArrowRight, Flame, Smile, Heart, Star, Compass } from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { CopiedToast } from "./CopiedToast";

interface PickupStyle {
  id: string;
  label: string;
  emoji: string;
  lines: string[];
}

const PICKUP_STYLES: PickupStyle[] = [
  {
    id: "smooth",
    label: "Smooth",
    emoji: "🍸",
    lines: [
      "I was going to wait three days to text you, but I don't have that kind of self-control.",
      "Are you a museum? Because I could honestly stare at you for hours and still want more.",
      "My friends asked why I was smiling at my phone. I didn't have the heart to tell them it's your fault.",
      "I'm usually pretty good at words, but your photos made me forget every single one.",
    ],
  },
  {
    id: "funny",
    label: "Funny",
    emoji: "😂",
    lines: [
      "Are you my appendix? Because I have this weird gut feeling I should take you out.",
      "Do you believe in love at first swipe, or should I unmatch and match with you again?",
      "I'd tell you you're cute, but I'm pretty sure your mirror beat me to it this morning.",
      "Are you a WiFi router? Because I'm feeling an undeniable connection with zero lag.",
    ],
  },
  {
    id: "flirty",
    label: "Flirty",
    emoji: "💋",
    lines: [
      "If we were in a staring contest right now, I'd lose on purpose just to keep looking at you.",
      "You look like trouble. Exactly the kind I was hoping to run into tonight.",
      "Dinner this week? You can pick the place, and I'll make sure you never regret saying yes.",
      "I'm not saying you're the main character in my thoughts right now, but you definitely stole the script.",
    ],
  },
  {
    id: "cheesy",
    label: "Cheesy",
    emoji: "🧀",
    lines: [
      "Is your name Google? Because you have everything I've been searching for.",
      "Do you have a map? I keep getting lost in those eyes of yours.",
      "Are you a campfire? Because you're hot and I want s'more.",
      "Feel my shirt. Know what it's made of? 100% boyfriend material.",
    ],
  },
  {
    id: "creative",
    label: "Creative",
    emoji: "🎨",
    lines: [
      "Two truths and a lie: I'm a Michelin chef, I've climbed Everest, and I knew I'd text you the second I saw your profile.",
      "On a scale of 1 to America, how free are you for coffee this Sunday?",
      "Quick question: does our first date include drinks, an overly competitive arcade game, or both?",
      "If you had to pick between a spontaneous weekend trip or an underground taco joint, which is our first date?",
    ],
  },
];

export function HomePickupLineSection() {
  const [activeStyle, setActiveStyle] = useState<string>("smooth");
  const [lineIndex, setLineIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const currentCategory = PICKUP_STYLES.find((s) => s.id === activeStyle) || PICKUP_STYLES[0];
  const currentLine = currentCategory.lines[lineIndex % currentCategory.lines.length];

  const handleNextLine = () => {
    playClickSound();
    setLineIndex((prev) => prev + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentLine);
    } catch {}
    playClickSound();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full bg-white rounded-3xl p-6 sm:p-10 border border-[var(--border)] shadow-[0_4px_24px_rgba(25,24,29,0.04)]">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Left Column: Heading & Description */}
        <div className="flex-1 max-w-[500px]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0F2] text-[#FF5B72] text-[12px] font-bold uppercase tracking-wider mb-4 border border-[#FFE0E5]">
            <Sparkles size={14} />
            <span>Never Get Left On Read</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mb-3">
            Find the right words to break the ice.
          </h2>

          <p className="text-[15px] text-[var(--foreground-secondary)] leading-relaxed mb-6">
            Tired of generic "hey" messages? Switch between smooth, funny, flirty, cheesy, and creative lines generated to trigger a response and start real banter immediately.
          </p>

          {/* Style Selector Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {PICKUP_STYLES.map((style) => {
              const isActive = activeStyle === style.id;
              return (
                <button
                  key={style.id}
                  onClick={() => {
                    playClickSound();
                    setActiveStyle(style.id);
                    setLineIndex(0);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#FF5B72] text-white shadow-md shadow-[#FF5B72]/30 scale-102"
                      : "bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)] hover:border-gray-300"
                  }`}
                >
                  <span>{style.emoji}</span>
                  <span>{style.label}</span>
                </button>
              );
            })}
          </div>

          <Link
            href="/pickup-line"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-[#FF5B72] hover:text-[#F04860] group text-decoration-none"
          >
            <span>Open Full Pickup Line Generator</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Right Column: Live Line Preview Card */}
        <div className="w-full lg:w-[480px]">
          <div className="bg-[var(--background)] rounded-2xl p-6 sm:p-7 border border-[var(--border)] shadow-sm relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF5B72] bg-white px-3 py-1 rounded-full border border-[var(--border)] shadow-xs">
                {currentCategory.emoji} {currentCategory.label} Opener
              </span>
              <span className="text-[11px] font-medium text-[var(--muted)]">
                Ready to send
              </span>
            </div>

            <div className="min-h-[100px] flex items-center mb-6">
              <p className="text-[17px] sm:text-[18px] font-semibold text-[var(--foreground)] leading-relaxed m-0 italic">
                &ldquo;{currentLine}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
              <button
                onClick={handleCopy}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[14px] font-bold transition-all cursor-pointer shadow-sm ${
                  copied
                    ? "bg-[#2E9B71] text-white"
                    : "bg-[#FF5B72] hover:bg-[#F04860] text-white"
                }`}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? "Copied!" : "Copy Opener"}</span>
              </button>

              <button
                onClick={handleNextLine}
                className="w-12 h-12 rounded-xl bg-white border border-[var(--border)] hover:border-gray-400 flex items-center justify-center text-[var(--foreground)] transition-colors cursor-pointer shadow-xs"
                title="Shuffle Line"
                aria-label="Generate another pickup line"
              >
                <RefreshCw size={17} className="hover:rotate-45 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <CopiedToast visible={copied} onHide={() => setCopied(false)} message="Pickup line copied to clipboard!" />
    </section>
  );
}
