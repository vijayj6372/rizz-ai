"use client";

import React, { useState, useCallback, useRef } from "react";
import Link from "next/link";
import {
  Upload,
  ArrowRight,
  SlidersHorizontal,
  Copy,
  Check,
  RefreshCw,
  Flame,
} from "lucide-react";
import { flirtyLines, poeticLines, boldSexyLines } from "@/data/pickupLines";
import { playClickSound } from "@/lib/sound";

export function ProductShowcase() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [currentTone, setCurrentTone] = useState<"smooth" | "flirty" | "bold">("smooth");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Dynamic lines state
  const [lines, setLines] = useState<string[]>([
    "I was going to say something smooth, but you just made me forget my entire script.",
    "Are we having our first drink on Friday, or should I pretend I'm busy until Saturday?",
    "My Spotify algorithm said we belong together, and honestly who am I to argue with data?",
  ]);

  const handleGenerate = useCallback((tone: "smooth" | "flirty" | "bold") => {
    playClickSound();
    setCurrentTone(tone);
    setIsScanning(true);

    setTimeout(() => {
      let pool = flirtyLines;
      if (tone === "bold") pool = boldSexyLines;
      if (tone === "smooth") pool = poeticLines;

      const randomLines = [
        pool[Math.floor(Math.random() * pool.length)],
        flirtyLines[Math.floor(Math.random() * flirtyLines.length)],
        boldSexyLines[Math.floor(Math.random() * boldSexyLines.length)],
      ];

      setLines(randomLines);
      setIsScanning(false);
    }, 400);
  }, []);

  const handleCopy = useCallback(async (line: string, idx: number) => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(line);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = line;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  }, []);

  const toneConfig = {
    smooth: { label: "Smooth", description: "Gentle & Charismatic", bg: "bg-neutral-900", hover: "hover:bg-neutral-800", text: "text-white", border: "border-neutral-900" },
    flirty: { label: "Flirty", description: "Playful & Cheeky", bg: "bg-primary", hover: "hover:bg-primary-hover", text: "text-primary-foreground", border: "border-primary" },
    bold: { label: "Bold", description: "Bold & Spicy", bg: "bg-amber-500", hover: "hover:bg-amber-600", text: "text-white", border: "border-amber-500" },
  } as const;

  return (
    <section className="py-20 lg:py-28 bg-background-alt border-t border-border">
      <div className="container-default">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-20">
          <div className="badge-primary mb-4 inline-flex items-center gap-2">
            <SlidersHorizontal size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>AI WINGMAN &amp; SCREENSHOT ANALYZER</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight">
            Your conversations deserve{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
              better replies.
            </span>
          </h2>
          <p className="text-lg text-foreground-muted leading-relaxed">
            Stuck on what to text next? Upload any dating app chat screenshot or choose a vibe.
            Get high-converting replies that keep the momentum going.
          </p>
        </div>

        {/* Product Composition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          {/* Left Column: Upload & Tone Controls (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Upload Zone Card */}
            <div className="card-interactive p-6 flex flex-col items-center text-center">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={() => handleGenerate(currentTone)}
              />

              <div
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-primary/30 hover:border-primary rounded-2xl p-7 flex flex-col items-center justify-center gap-3 bg-background-alt hover:bg-surface transition-all cursor-pointer group"
                role="button"
                tabIndex={0}
                aria-label="Upload chat screenshot"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Upload className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-base font-bold text-foreground block mb-0.5">
                    Upload Chat Screenshot
                  </span>
                  <span className="text-sm text-foreground-muted">
                    Tinder, Bumble, Hinge, iMessage (PNG, JPG)
                  </span>
                </div>
              </div>

              {/* Quick Tone Selectors */}
              <div className="w-full mt-6 text-left">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground-subtle">
                    Vibe Intensity
                  </span>
                  <span className="text-xs font-semibold text-primary">
                    {toneConfig[currentTone].description}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Select reply vibe">
                  {(["smooth", "flirty", "bold"] as const).map((tone) => (
                    <button
                      key={tone}
                      onClick={() => handleGenerate(tone)}
                      role="radio"
                      aria-checked={currentTone === tone}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        currentTone === tone
                          ? `${toneConfig[tone].bg} ${toneConfig[tone].text} ${toneConfig[tone].border}`
                          : "bg-surface text-foreground-muted border-border hover:border-foreground/30"
                      }`}
                    >
                      {toneConfig[tone].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full experience link */}
              <Link
                href="/upload-screenshot"
                className="btn-secondary w-full justify-center !py-2.5 !text-xs mt-5"
              >
                <span>Open Full AI Wingman Page</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Generated Replies (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1 mb-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-foreground">
                  Suggested Replies
                </span>
                <span className="badge-success text-[11px]">
                  Live Ready
                </span>
              </div>
              <button
                onClick={() => handleGenerate(currentTone)}
                disabled={isScanning}
                className="btn-ghost text-xs gap-1.5"
                aria-label={isScanning ? "Generating replies..." : "Shuffle new replies"}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? "animate-spin" : ""}`} aria-hidden="true" />
                <span>{isScanning ? "Generating..." : "Shuffle New Replies"}</span>
              </button>
            </div>

            {/* Reply Bubbles */}
            <div className="flex flex-col gap-3" role="list" aria-label="Generated reply suggestions">
              {lines.map((line, idx) => {
                const isCopied = copiedIdx === idx;
                return (
                  <div
                    key={`${line}-${idx}`}
                    role="listitem"
                    className={`card-interactive p-4 sm:p-5 transition-all flex items-start justify-between gap-4 group ${
                      isScanning ? "opacity-50" : "opacity-100"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-background-alt border border-border text-xs font-extrabold text-foreground-muted flex items-center justify-center">
                        0{idx + 1}
                      </span>
                      <p className="text-base sm:text-lg font-medium text-foreground leading-relaxed m-0">
                        &ldquo;{line}&rdquo;
                      </p>
                    </div>

                    <button
                      onClick={() => handleCopy(line, idx)}
                      className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isCopied
                          ? "bg-success text-success-foreground border-success"
                          : "bg-background-alt text-foreground border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
                      }`}
                      aria-label={isCopied ? "Copied to clipboard" : `Copy reply ${idx + 1}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
