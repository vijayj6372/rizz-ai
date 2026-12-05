"use client";

import React from "react";
import {
  Zap,
  ShieldCheck,
  Smartphone,
  Layers,
  HeartHandshake,
  Globe,
  Sparkles,
} from "lucide-react";

interface BenefitItem {
  icon: React.ReactNode;
  iconColor: "primary" | "secondary" | "success" | "warning" | "accent" | "destructive";
  iconBg: string;
  title: string;
  description: string;
}

const benefits: BenefitItem[] = [
  {
    icon: <Zap className="w-5 h-5" />,
    iconColor: "primary",
    iconBg: "bg-primary/10",
    title: "Instant Fast Interactions",
    description:
      "Generate smooth conversation openers and replies in under a second without lag or waiting.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    iconColor: "success",
    iconBg: "bg-success/10",
    title: "Privacy-Conscious Architecture",
    description:
      "Your chat screenshots, selfies, and responses process locally in your browser. We never store personal conversations.",
  },
  {
    icon: <Layers className="w-5 h-5" />,
    iconColor: "secondary",
    iconBg: "bg-secondary/10",
    title: "10+ Creative Experiences",
    description:
      "From AI wingman advice and pickup lines to PSL face ratings, roast generators, and couple games.",
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    iconColor: "warning",
    iconBg: "bg-warning/10",
    title: "100% Mobile-Friendly",
    description:
      "Built responsive for iPhone, Android, and desktop browsers. Perfect for copy-pasting directly into Tinder or Hinge.",
  },
  {
    icon: <HeartHandshake className="w-5 h-5" />,
    iconColor: "accent",
    iconBg: "bg-accent/10",
    title: "Convenient & 100% Free",
    description:
      "No download required, no sign-up wall, and no subscriptions. Start using every feature instantly.",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    iconColor: "destructive",
    iconBg: "bg-destructive/10",
    title: "Multilingual Support",
    description:
      "Available in 10 languages including English, German, French, Spanish, Japanese, and Hinglish.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container-default">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-primary inline-flex items-center gap-2 mb-4">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">WHY CHOOSE RIZZAI</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight">
            Built for confidence, <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">privacy & ease.</span>
          </h2>
          <p className="text-[17px] text-foreground-muted leading-relaxed">
            Everything you need from a modern AI companion, without intrusive tracking,
            mandatory paywalls, or generic template outputs.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="card-elevated p-6 border-border flex flex-col justify-start"
            >
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${b.iconBg} text-${b.iconColor}`}>
                {b.icon}
              </div>
              <h3 className="text-[17px] font-extrabold text-foreground mb-2 leading-snug">
                {b.title}
              </h3>
              <p className="text-[14px] text-foreground-muted leading-relaxed m-0">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
