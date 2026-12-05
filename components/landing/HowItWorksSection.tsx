"use client";

import React from "react";
import { ArrowRight, Sparkles, Shield, Zap, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Pick your tool",
    description: "Choose from Chat Assistant, Looksmaxing AI, Couple Games, or 10+ free tools — all on one platform.",
    icon: Sparkles,
    href: "/upload-screenshot",
    color: "primary",
  },
  {
    number: "02",
    title: "Add your context",
    description: "Upload a screenshot, paste a conversation, share a bio, or snap a selfie. No typing required.",
    icon: Zap,
    href: "/looksmaxing",
    color: "accent",
  },
  {
    number: "03",
    title: "Get instant results",
    description: "AI generates personalized replies, facial analysis, or game content in under a second — fully in-browser.",
    icon: CheckCircle,
    href: "/couple-games",
    color: "success",
  },
  {
    number: "04",
    title: "Copy, play, or save",
    description: "Use the reply immediately, play a game with your partner, or save insights for later. Zero friction.",
    icon: ArrowRight,
    href: "/fun-features",
    color: "secondary",
  },
];

const principles = [
  {
    icon: Shield,
    title: "100% Private",
    description: "Everything runs in your browser. No servers see your chats, photos, or data. Ever.",
    color: "primary",
  },
  {
    icon: Zap,
    title: "Instant & Free",
    description: "No waiting, no paywalls, no login. Open the tool and start getting results immediately.",
    color: "accent",
  },
  {
    icon: Sparkles,
    title: "Always Improving",
    description: "New tools monthly. Better models weekly. Your feedback shapes what we build next.",
    color: "success",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28 bg-white/55 backdrop-blur-sm border-y border-[#D5DFF8]/70">
      <div className="container-default">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground mb-4">
            Four steps to better dating
          </h2>
          <p className="text-body-lg text-foreground-muted leading-relaxed">
            No complex setup. No learning curve. Just open, input, and go.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative max-w-4xl mx-auto mb-20">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-success -translate-x-1/2" aria-hidden="true" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex items-start gap-8 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                {/* Step Card */}
                <Card
                  variant="interactive"
                  padding="lg"
                  className={`lg:w-1/2 relative z-10 group ${index % 2 === 0 ? "lg:pr-12" : "lg:pl-12"}`}
                >
                  <div className="flex items-start gap-4">
                    {/* Number & Icon */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-primary-foreground font-bold text-xl">
                          {step.number}
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[var(--color-bg-background)] flex items-center justify-center border border-border">
                          <step.icon className={`w-5 h-5 text-${step.color}`} aria-hidden="true" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-heading-md font-extrabold text-foreground mb-2">{step.title}</h3>
                      <p className="text-body-md text-foreground-muted leading-relaxed mb-4">{step.description}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        rightIcon={<ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />}
                        asChild
                      >
                        <Link href={step.href}>Try {step.title.split(" ")[1]} →</Link>
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Connector Dot (mobile) */}
                <div className="hidden lg:block absolute left-1/2 top-10 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 z-20" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {principles.map((principle) => (
            <Card
              key={principle.title}
              variant="default"
              padding="lg"
              className="text-center group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-bg-background-alt)] flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-normal">
                <principle.icon className={`w-7 h-7 text-${principle.color}`} aria-hidden="true" />
              </div>
              <h3 className="text-heading-sm font-extrabold text-foreground mb-2">{principle.title}</h3>
              <p className="text-body-md text-foreground-muted leading-relaxed">{principle.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}