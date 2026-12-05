"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Award, Eye, ShieldCheck, TrendingUp, CheckCircle2 } from "lucide-react";

export function HomeLooksmaxingSection() {
  const metrics = [
    { label: "Canthal Tilt", value: "Positive", tag: "Favorable", color: "#2E9B71" },
    { label: "Eye Shape", value: "Almond / Hunter", tag: "Defined", color: "#FF5B72" },
    { label: "Facial Symmetry", value: "93.4%", tag: "Balanced", color: "#3B82F6" },
    { label: "Jawline Definition", value: "Angular", tag: "Strong", color: "#A18BFF" },
  ];

  return (
    <section className="w-full bg-white rounded-3xl p-6 sm:p-10 border border-[var(--border)] shadow-[0_4px_24px_rgba(25,24,29,0.04)]">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Left Column */}
        <div className="flex-1 max-w-[500px]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F0FF] text-[#A18BFF] text-[12px] font-bold uppercase tracking-wider mb-4 border border-[#E9E3FF]">
            <Sparkles size={14} />
            <span>Science-Backed Aesthetics</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mb-3">
            Your glow-up starts with understanding your style.
          </h2>

          <p className="text-[15px] text-[var(--foreground-secondary)] leading-relaxed mb-6">
            Explore facial geometry analysis based on the PSL rating scale. Get objective feedback on eye angles, cheekbones, jaw definition, and personalized daily grooming roadmaps to look your best.
          </p>

          <div className="flex flex-col gap-3 mb-6">
            <div className="flex items-center gap-2.5 text-[14px] text-[var(--foreground)] font-medium">
              <CheckCircle2 size={18} className="text-[#2E9B71]" />
              <span>PSL scale ratings & symmetry index</span>
            </div>
            <div className="flex items-center gap-2.5 text-[14px] text-[var(--foreground)] font-medium">
              <CheckCircle2 size={18} className="text-[#2E9B71]" />
              <span>Custom grooming & styling priorities</span>
            </div>
            <div className="flex items-center gap-2.5 text-[14px] text-[var(--foreground)] font-medium">
              <CheckCircle2 size={18} className="text-[#2E9B71]" />
              <span>100% private in-browser analysis (no images saved)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/looksmaxing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF5B72] to-[#FF4565] text-white text-[14px] font-bold shadow-md shadow-[#FF5B72]/30 hover:shadow-lg transition-all text-decoration-none"
            >
              <span>Scan Face Free</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/looksmaxing/tips"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--foreground)] hover:text-[#FF5B72] transition-colors text-decoration-none"
            >
              <span>Browse 200+ Tips</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Right Column: Visual Dashboard Card */}
        <div className="w-full lg:w-[480px]">
          <div className="bg-[var(--background)] rounded-2xl p-6 sm:p-7 border border-[var(--border)] shadow-sm">
            {/* Header with Score */}
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border)] mb-5">
              <div>
                <span className="text-[11px] font-bold text-[var(--muted)] uppercase tracking-wider block">
                  Aesthetic Harmony Score
                </span>
                <span className="text-[28px] font-extrabold text-[var(--foreground)] tracking-tight">
                  7.4 <span className="text-[14px] font-bold text-[var(--muted)]">/ 8.0</span>
                </span>
              </div>

              <div className="px-3 py-1.5 rounded-full bg-[#EBF8F2] text-[#2E9B71] border border-[#D1F2E2] text-[12px] font-extrabold flex items-center gap-1.5">
                <TrendingUp size={14} />
                <span>Top Tier</span>
              </div>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white border border-[var(--border)]">
                  <span className="text-[11px] text-[var(--muted)] font-medium block mb-0.5">
                    {m.label}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[var(--foreground)]">
                      {m.value}
                    </span>
                    <span
                      className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: m.color }}
                    >
                      {m.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Grooming Priority Banner */}
            <div className="p-3.5 rounded-xl bg-white border border-[var(--border)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-[16px]">✂️</span>
                <div>
                  <span className="text-[11px] font-extrabold text-[#FF5B72] uppercase tracking-wider block">
                    Priority #1 Recommendation
                  </span>
                  <span className="text-[12.5px] font-bold text-[var(--foreground)]">
                    Clean Beard Trimming & Jaw Framing
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[var(--muted)]">+0.4 Potential</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
