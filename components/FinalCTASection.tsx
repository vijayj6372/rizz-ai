"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Sparkles } from "lucide-react";
import { playClickSound } from "@/lib/sound";

export function FinalCTASection() {
  return (
    <section className="py-20 lg:py-28 bg-background-alt border-t border-border">
      <div className="container-default">
        <div className="relative max-w-4xl mx-auto rounded-3xl p-8 sm:p-14 text-center overflow-hidden bg-gradient-to-br from-[#070B2B] via-[#10164A] to-[#1A1F63] text-white shadow-2xl border border-white/15">
          {/* Subtle background glow */}
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#F66668]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-[#0A84FF]/25 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Top pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold uppercase tracking-widest text-warning mb-6">
              <Flame className="w-3.5 h-3.5 fill-warning" />
              <span>LEVEL UP YOUR DATING TODAY</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-background mb-5 max-w-2xl leading-tight">
              Your next conversation{" "}
              <span className="bg-gradient-to-r from-primary via-warning to-secondary bg-clip-text text-transparent">
                starts here.
              </span>
            </h2>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-foreground-subtle max-w-xl mb-9 leading-relaxed font-normal">
              Explore RizzAI and discover a more confident way to express yourself. 100% free,
              no download or credit card needed.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                href="/upload-screenshot"
                onClick={() => playClickSound()}
                className="btn-primary w-full sm:w-auto text-[16px] !py-3.5 !px-8 shadow-lg shadow-primary/30"
              >
                <span>Try AI Wingman Free</span>
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
              <Link
                href="/pickup-line"
                onClick={() => playClickSound()}
                className="w-full sm:w-auto btn-ghost text-white border-white/20 hover:bg-white/15"
              >
                <span>Browse Pickup Lines</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
