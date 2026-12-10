import React from "react";
import { ArrowRight, Compass, SlidersHorizontal, Shield, Zap, CheckCircle, Wand2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Pick your tool",
    description: "Choose from Chat Assistant, Looksmaxing AI, Couple Games, or 10+ free tools — all on one platform.",
    icon: Compass,
    href: "/upload-screenshot",
    action: "Try AI Wingman",
    iconColor: "text-[#e55053]",
  },
  {
    number: "02",
    title: "Add your context",
    description: "Upload a screenshot, paste a conversation, share a bio, or snap a selfie. No typing required.",
    icon: Zap,
    href: "/looksmaxing",
    action: "Try Looksmaxing",
    iconColor: "text-[#0874de]",
  },
  {
    number: "03",
    title: "Get instant results",
    description: "AI generates personalized replies, facial analysis, or game content in under a second — fully in-browser.",
    icon: CheckCircle,
    href: "/couple-games",
    action: "Play Couple Games",
    iconColor: "text-[#24855e]",
  },
  {
    number: "04",
    title: "Copy, play, or save",
    description: "Use the reply immediately, play a game with your partner, or save insights for later. Zero friction.",
    icon: ArrowRight,
    href: "/fun-features",
    action: "Explore free tools",
    iconColor: "text-zinc-700",
  },
];

const principles = [
  {
    icon: Shield,
    title: "100% Private",
    description: "Everything runs in your browser. No servers see your chats, photos, or data. Ever.",
    iconColor: "text-[#e55053]",
  },
  {
    icon: Zap,
    title: "Instant & Free",
    description: "No waiting, no paywalls, no login. Open the tool and start getting results immediately.",
    iconColor: "text-[#0874de]",
  },
  {
    icon: Wand2,
    title: "Always Improving",
    description: "New tools monthly. Better models weekly. Your feedback shapes what we build next.",
    iconColor: "text-[#24855e]",
  },
];

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-it-works-title"
      className="relative overflow-hidden border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="container-default relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#c92f43]">
            <SlidersHorizontal size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            How it works
          </span>
          <h2
            id="how-it-works-title"
            className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            Four steps to better dating
          </h2>
          <p className="text-base leading-relaxed text-foreground-muted sm:text-lg">
            No complex setup. No learning curve. Just open, input, and go.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <Card
              key={step.number}
              padding="none"
              className="group flex h-full flex-col rounded-2xl border-zinc-200 dark:border-zinc-800 bg-white p-5 transition-colors duration-200 hover:border-zinc-400 sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-[0.12em] tabular-nums text-zinc-500">
                  STEP {step.number}
                </span>
                <step.icon size={20} strokeWidth={1.75} className={`shrink-0 ${step.iconColor}`} aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-6 text-foreground-muted">
                {step.description}
              </p>
              <Link
                href={step.href}
                className="group/link mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-5 text-sm font-bold text-[#d94450] transition-colors hover:text-[#b92f3b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f66668] focus-visible:ring-offset-4"
              >
                {step.action}
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="shrink-0 transition-transform duration-200 group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-14 border-t border-zinc-200 dark:border-zinc-800 pt-10 sm:mt-16 sm:pt-12">
          <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            Built for less friction
          </p>
          <div className="grid gap-4 md:grid-cols-3">
          {principles.map((principle) => (
            <Card
              key={principle.title}
              padding="none"
              className="flex flex-col gap-1.5 rounded-2xl border-zinc-200 dark:border-zinc-800 bg-white p-5 transition-colors duration-200 hover:border-zinc-400 sm:p-6"
            >
              <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-foreground tracking-tight">
                <principle.icon size={18} strokeWidth={1.75} className={`shrink-0 ${principle.iconColor}`} aria-hidden="true" />
                <span>{principle.title}</span>
              </h3>
              <p className="text-sm leading-6 text-foreground-muted">
                {principle.description}
              </p>
            </Card>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}