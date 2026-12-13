"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { useLanguage } from "@/context/LanguageContext";

export function FinalCTASection() {
  const { messages, localizeHref } = useLanguage();
  const c = messages.home.cta;
  return (
    <section className="py-20 lg:py-28 bg-background-alt border-t border-border">
      <div className="container-default">
        <div className="relative max-w-4xl mx-auto rounded-3xl p-8 sm:p-14 text-center overflow-hidden bg-zinc-950 text-white border border-zinc-800">
          <div className="relative z-10 flex flex-col items-center">
            {/* Top pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold uppercase tracking-widest text-warning mb-6">
              <Flame className="w-3.5 h-3.5 fill-warning" />
              <span>{c.badge}</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-background mb-5 max-w-2xl leading-tight">
              {c.headlineStart}{" "}
              <span className="bg-gradient-to-r from-primary via-warning to-secondary bg-clip-text text-transparent">
                {c.headlineAccent}
              </span>
            </h2>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-foreground-subtle max-w-xl mb-9 leading-relaxed font-normal">
              {c.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                href={localizeHref("/upload-screenshot")}
                onClick={() => playClickSound()}
                className="btn-primary w-full sm:w-auto text-[16px] !py-3.5 !px-8"
              >
                <span>{c.primaryBtn}</span>
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
              <Link
                href={localizeHref("/couple-games")}
                onClick={() => playClickSound()}
                className="w-full sm:w-auto btn-ghost text-white border-white/20 hover:bg-white/15"
              >
                <span>{c.secondaryBtn}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
