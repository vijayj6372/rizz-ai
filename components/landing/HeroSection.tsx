"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MessageSquare,
  Heart,
  ArrowRight,
  Target,
  Shield,
  Users,
  CheckCircle,
} from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { messages, localizeHref } = useLanguage();
  const h = messages.home;
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden plug-gradient-bg pt-12">
      {/* Animated Background Glows (Plug AI Lavender + Sky) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-16 left-1/4 w-[420px] h-[420px] rounded-full bg-[#9B95F5]/25 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-16 right-1/4 w-[360px] h-[360px] rounded-full bg-[#62B5FF]/25 blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F66668]/10 blur-3xl animate-pulse-slow delay-2000" />
      </div>

      <div className="relative container-default py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content Grid */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Copy & Signature Coral Action Cards */}
            <div className="lg:col-span-6 text-center lg:text-left">
              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#17192E] leading-[1.08] mb-5 tracking-tight">
                {h.heroTitleStart}
                <span className="plug-wordmark inline-block px-1">
                  {h.heroTitleAccent}
                </span>
                {h.heroTitleEnd}
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-[#3E4463] font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7">
                {h.heroSubtitle}
              </p>

              {/* 3 Signature Plug AI Coral Action Cards */}
              <div className="grid gap-3.5 max-w-lg mx-auto lg:mx-0 mb-8 text-left">
                <Link
                  href={localizeHref("/upload-screenshot")}
                  onClick={() => playClickSound()}
                  className="plug-coral-card p-4 sm:px-5 flex items-center gap-4 no-underline"
                >
                  <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-extrabold text-base sm:text-lg text-white leading-tight">
                      {h.cardUploadTitle}
                    </div>
                    <div className="text-xs sm:text-sm text-white/85">
                      {h.cardUploadDesc}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/85 flex-shrink-0" />
                </Link>

                <Link
                  href={localizeHref("/pickup-line")}
                  onClick={() => playClickSound()}
                  className="plug-coral-card p-4 sm:px-5 flex items-center gap-4 no-underline"
                >
                  <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-extrabold text-base sm:text-lg text-white leading-tight">
                      {h.cardPickupTitle}
                    </div>
                    <div className="text-xs sm:text-sm text-white/85">
                      {h.cardPickupDesc}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/85 flex-shrink-0" />
                </Link>

                <Link
                  href={localizeHref("/couple-games")}
                  onClick={() => playClickSound()}
                  className="plug-coral-card relative p-4 sm:px-5 flex items-center gap-4 no-underline"
                >
                  <span className="absolute -top-2.5 left-5 px-2.5 py-0.5 rounded-full bg-[#FFADAE] text-white text-[10px] font-extrabold tracking-wider uppercase shadow-xs">
                    {h.cardGamesBadge}
                  </span>
                  <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-extrabold text-base sm:text-lg text-white leading-tight">
                      {h.cardGamesTitle}
                    </div>
                    <div className="text-xs sm:text-sm text-white/85">
                      {h.cardGamesDesc}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/85 flex-shrink-0" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs sm:text-sm font-semibold text-[#3E4463]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#2E9B71]" aria-hidden="true" />
                  {h.trustFree}
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#0A84FF]" aria-hidden="true" />
                  {h.trustApps}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#F66668]" aria-hidden="true" />
                  {h.trustNoLogin}
                </span>
              </div>
            </div>

            {/* Right: Hero Rizz Showcase Image */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative w-full max-w-[640px] lg:w-[110%] lg:max-w-[660px] flex items-center justify-center">
                <Image
                  src="/images/rizz-hero-1.png"
                  alt={h.heroImageAlt}
                  width={730}
                  height={512}
                  sizes="(max-width: 1024px) 100vw, 660px"
                  priority
                  className="w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(32,48,112,0.24)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
