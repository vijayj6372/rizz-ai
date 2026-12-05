"use client";

import React from "react";
import { Sparkles, MousePointer, Sliders, CheckCircle2, MessageSquare, Flame, Check } from "lucide-react";

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconColor: "primary" | "secondary" | "success";
  iconBg: string;
  preview: React.ReactNode;
}

const steps: StepItem[] = [
  {
    number: "01",
    title: "Choose your tool",
    description:
      "Select from AI Wingman, Pickup Line Generator, Looksmaxing Face Rating, or Couple Games.",
    icon: <MousePointer className="w-6 h-6" />,
    iconColor: "primary",
    iconBg: "bg-primary/10",
    preview: (
      <div className="flex items-center gap-2 p-2 rounded-xl bg-surface border border-border">
        <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary text-xs font-extrabold flex items-center justify-center">
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
        </span>
        <span className="text-xs font-bold text-foreground">AI Wingman Active</span>
      </div>
    ),
  },
  {
    number: "02",
    title: "Enter your content",
    description:
      "Upload a chat screenshot, select your preferred tone (smooth, flirty, bold), or take a fun quiz.",
    icon: <Sliders className="w-6 h-6" />,
    iconColor: "secondary",
    iconBg: "bg-secondary/10",
    preview: (
      <div className="flex items-center justify-between p-2 rounded-xl bg-surface border border-border text-xs font-bold">
        <span className="text-foreground-muted">Spiciness:</span>
        <span className="text-secondary flex items-center gap-1">
          <Flame className="w-3 h-3 fill-current" aria-hidden="true" />
          High Flirt
        </span>
      </div>
    ),
  },
  {
    number: "03",
    title: "Explore your results",
    description:
      "Copy high-converting replies with one tap, review facial symmetry scores, or share couple results.",
    icon: <CheckCircle2 className="w-6 h-6" />,
    iconColor: "success",
    iconBg: "bg-success/10",
    preview: (
      <div className="flex items-center justify-between p-2 rounded-xl bg-success/10 text-success border border-success/20 text-xs font-extrabold">
        <span className="flex items-center gap-1">
          <Check className="w-3 h-3" aria-hidden="true" />
          Copied to clipboard
        </span>
        <span>98% match</span>
      </div>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28 bg-background border-t border-border">
      <div className="container-default">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-primary inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">SIMPLE & EFFORTLESS</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight">
            How RizzAI <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">works.</span>
          </h2>
          <p className="text-[17px] text-foreground-muted leading-relaxed">
            Zero complicated setup, zero paywalls. Go from a dead conversation to an exciting
            reply in under ten seconds.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.number}
              className="card-elevated p-7 border-border flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-black tracking-tight text-foreground">
                    {step.number}
                  </span>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs ${step.iconBg} text-${step.iconColor}`}>
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-[18px] font-extrabold text-foreground mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[14px] text-foreground-muted leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Preview UI Box */}
              <div className="p-3 rounded-2xl bg-background border border-border/70">
                {step.preview}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
