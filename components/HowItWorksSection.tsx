import React from "react";
import { SlidersHorizontal, MousePointer, Sliders, CheckCircle2, MessageSquare, Flame, Check } from "lucide-react";

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  preview: React.ReactNode;
}

const steps: StepItem[] = [
  {
    number: "01",
    title: "Choose your tool",
    description:
      "Select from AI Wingman, Pickup Line Generator, Looksmaxing Face Rating, or Couple Games.",
    icon: <MousePointer size={20} strokeWidth={1.75} className="shrink-0 text-primary" aria-hidden="true" />,
    preview: (
      <div className="flex items-center gap-2 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs font-bold text-foreground">
        <MessageSquare size={15} strokeWidth={1.75} className="shrink-0 text-primary" aria-hidden="true" />
        <span>AI Wingman Active</span>
      </div>
    ),
  },
  {
    number: "02",
    title: "Enter your content",
    description:
      "Upload a chat screenshot, select your preferred tone (smooth, flirty, bold), or take a fun quiz.",
    icon: <Sliders size={20} strokeWidth={1.75} className="shrink-0 text-secondary" aria-hidden="true" />,
    preview: (
      <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs font-bold">
        <span className="text-foreground-muted">Spiciness:</span>
        <span className="text-secondary flex items-center gap-1">
          <Flame size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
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
    icon: <CheckCircle2 size={20} strokeWidth={1.75} className="shrink-0 text-success" aria-hidden="true" />,
    preview: (
      <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs font-extrabold text-success">
        <span className="flex items-center gap-1">
          <Check size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          Copied to clipboard
        </span>
        <span className="tabular-nums">98% match</span>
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
          <div className="inline-flex items-center gap-2 mb-4 text-primary">
            <SlidersHorizontal size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">SIMPLE &amp; EFFORTLESS</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight tracking-tight">
            How RizzAI works.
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
              className="bg-surface border border-zinc-200 dark:border-zinc-800 rounded-2xl p-7 flex flex-col justify-between relative"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-2xl font-black tracking-tight tabular-nums text-foreground">
                    {step.number}
                  </span>
                  {step.icon}
                </div>

                <h3 className="text-[18px] font-extrabold text-foreground mb-2.5 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-[14px] text-foreground-muted leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {step.preview}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
