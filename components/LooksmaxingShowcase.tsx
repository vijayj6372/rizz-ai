"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Award,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Camera,
  Activity,
  User,
  Sun,
  Moon,
} from "lucide-react";
import { playClickSound } from "@/lib/sound";

interface MetricItem {
  label: string;
  value: string;
  status: string;
  badgeVariant: "success" | "secondary" | "primary" | "destructive" | "warning";
}

interface GlowUpStep {
  priority: string;
  title: string;
  desc: string;
  tag: string;
}

const sampleMetrics: MetricItem[] = [
  { label: "Canthal Tilt", value: "Positive (+4.2°)", status: "Top 5%", badgeVariant: "success" },
  { label: "Eye Shape", value: "Hunter / Almond", status: "High Harmony", badgeVariant: "secondary" },
  { label: "Jaw Structure", value: "Wide & Angular", status: "Strong", badgeVariant: "primary" },
  { label: "Facial Symmetry", value: "92.4% Index", status: "Exceptional", badgeVariant: "success" },
];

const glowUpSteps: GlowUpStep[] = [
  {
    priority: "Priority 01",
    title: "Jawline & Neck Grooming",
    desc: "Sharpen beard boundaries to accentuate mandibular angle definition.",
    tag: "Immediate Impact",
  },
  {
    priority: "Priority 02",
    title: "Daily SPF 50+ & Hydration",
    desc: "Prevent UV damage and retain skin elasticity for brighter complexion.",
    tag: "Long-term Glow",
  },
  {
    priority: "Priority 03",
    title: "Eyebrow Framing & Cleanup",
    desc: "Clean lower stray hairs to increase horizontal perceived eye tilt.",
    tag: "High ROI",
  },
];

export function LooksmaxingShowcase() {
  const [activeTab, setActiveTab] = useState<"ratings" | "tips">("ratings");

  return (
    <section className="py-20 lg:py-28 bg-background border-t border-border">
      <div className="container-default">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-20">
          <div className="badge-primary inline-flex items-center gap-2 mb-4">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">LOOKSMAXING & AESTHETICS AI</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight">
            Your glow-up starts with{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">understanding your style.</span>
          </h2>
          <p className="text-[17px] text-foreground-muted leading-relaxed">
            Get objective facial geometry analysis, PSL scale rating, and personalized grooming
            routines backed by aesthetic proportions.
          </p>
        </div>

        {/* Feature Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Left Column: Visual Scanner Mockup (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              {/* Card Header with tabs */}
              <div className="flex items-center justify-between pb-5 border-b border-border mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-extrabold text-sm" aria-hidden="true">
                    PSL
                  </div>
                  <div>
                    <h3 className="text-[16px] font-extrabold text-foreground m-0">
                      Facial Proportions Scan
                    </h3>
                    <span className="text-xs font-semibold text-foreground-muted">
                      Aesthetic Harmony Engine
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-background-alt border border-border" role="radiogroup" aria-label="Select view">
                  <button
                    onClick={() => {
                      playClickSound();
                      setActiveTab("ratings");
                    }}
                    role="radio"
                    aria-checked={activeTab === "ratings"}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border-none cursor-pointer ${
                      activeTab === "ratings"
                        ? "bg-surface text-foreground shadow-xs"
                        : "bg-transparent text-foreground-muted"
                    }`}
                  >
                    Metrics
                  </button>
                  <button
                    onClick={() => {
                      playClickSound();
                      setActiveTab("tips");
                    }}
                    role="radio"
                    aria-checked={activeTab === "tips"}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border-none cursor-pointer ${
                      activeTab === "tips"
                        ? "bg-surface text-foreground shadow-xs"
                        : "bg-transparent text-foreground-muted"
                    }`}
                  >
                    Glow-up
                  </button>
                </div>
              </div>

              {/* Overall Score Highlight Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20 mb-6 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-primary block">
                    Composite PSL Rating
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-extrabold text-foreground">
                      8.4<span className="text-sm font-bold text-foreground-muted"> / 10</span>
                    </span>
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-success/15 text-success badge-success">
                      High Tier Appeal
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-foreground-muted block">Percentile</span>
                  <span className="text-sm font-extrabold text-foreground">Top 4.8%</span>
                </div>
              </div>

              {/* Content Based on Active Tab */}
              {activeTab === "ratings" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6" role="list" aria-label="Facial metrics">
                  {sampleMetrics.map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-2xl bg-background border border-border flex flex-col justify-between"
                      role="listitem"
                    >
                      <span className="text-xs font-semibold text-foreground-muted">
                        {item.label}
                      </span>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[14px] font-extrabold text-foreground">
                          {item.value}
                        </span>
                        <span className={`badge-${item.badgeVariant} text-[10px] font-extrabold px-2 py-0.5 rounded-md`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-2.5 mb-6" role="list" aria-label="Glow-up steps">
                  {glowUpSteps.map((step) => (
                    <div
                      key={step.title}
                      className="p-3.5 rounded-2xl bg-background border border-border text-left"
                      role="listitem"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-extrabold uppercase text-primary">
                          {step.priority}
                        </span>
                        <span className="text-[10px] font-bold text-foreground-muted badge-secondary">
                          {step.tag}
                        </span>
                      </div>
                      <h4 className="text-[14px] font-extrabold text-foreground m-0 mb-1">
                        {step.title}
                      </h4>
                      <p className="text-xs text-foreground-muted m-0">{step.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Quick Action */}
              <Link
                href="/looksmaxing"
                onClick={() => playClickSound()}
                className="btn-primary w-full justify-center !py-3"
              >
                <span>Rate Your Face with Looksmaxing AI</span>
                <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Explanatory Value Props (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[16px] font-extrabold text-foreground mb-1">
                    Geometric Precision
                  </h4>
                  <p className="text-sm text-foreground-muted leading-relaxed m-0">
                    Calculates canthal tilt, facial thirds harmony, jawline width-to-height
                    ratios, and eye-spacing symmetry.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[16px] font-extrabold text-foreground mb-1">
                    Custom Glow-up Roadmap
                  </h4>
                  <p className="text-sm text-foreground-muted leading-relaxed m-0">
                    Get ranked grooming priorities: beard tailoring, skincare routines,
                    haircut choices, and mewing habit checklists.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[16px] font-extrabold text-foreground mb-1">
                    100% Private & In-Browser
                  </h4>
                  <p className="text-sm text-foreground-muted leading-relaxed m-0">
                    Your photos are never uploaded or stored on any server. Analysis runs
                    entirely in your device browser.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/looksmaxing"
                onClick={() => playClickSound()}
                className="btn-primary"
              >
                <span>Try Face Rating</span>
                <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
              </Link>
              <Link
                href="/looksmaxing/tips"
                className="btn-secondary"
              >
                <span>Read Glow-up Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
