"use client";

import React from "react";
import { ArrowRight, Compass, SlidersHorizontal, Shield, Zap, CheckCircle, Wand2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const STEP_VISUALS = [
  { icon: Compass, iconColor: "text-[#e55053]" },
  { icon: Zap, iconColor: "text-[#0874de]" },
  { icon: CheckCircle, iconColor: "text-[#24855e]" },
] as const;

const PRINCIPLE_VISUALS = [
  { icon: Wand2, iconColor: "text-[#e55053]" },
  { icon: Shield, iconColor: "text-[#0874de]" },
  { icon: Zap, iconColor: "text-[#24855e]" },
] as const;

export function HowItWorksSection() {
  const { messages, localizeHref } = useLanguage();
  const h = messages.home.howItWorks;
  return (
    <section
      aria-labelledby="how-it-works-title"
      className="relative overflow-hidden border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="container-default relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#c92f43]">
            <SlidersHorizontal size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            {h.eyebrow}
          </span>
          <h2
            id="how-it-works-title"
            className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            {h.title}
          </h2>
          <p className="text-base leading-relaxed text-foreground-muted sm:text-lg">
            {h.subtitle}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {h.steps.map((step, index) => {
            const visual = STEP_VISUALS[index % STEP_VISUALS.length];
            const StepIcon = visual.icon;
            return (
            <Card
              key={step.number}
              padding="none"
              className="group flex h-full flex-col rounded-2xl border-zinc-200 dark:border-zinc-800 bg-white p-5 transition-colors duration-200 hover:border-zinc-400 sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-[0.12em] tabular-nums text-zinc-500">
                  {h.stepPrefix} {step.number}
                </span>
                <StepIcon size={20} strokeWidth={1.75} className={`shrink-0 ${visual.iconColor}`} aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-6 text-foreground-muted">
                {step.description}
              </p>
              <Link
                href={localizeHref(step.href)}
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
            );
          })}
        </div>

        <div className="mt-14 border-t border-zinc-200 dark:border-zinc-800 pt-10 sm:mt-16 sm:pt-12">
          <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            {h.builtForLessFriction}
          </p>
          <div className="grid gap-4 md:grid-cols-3">
          {h.principles.map((principle, index) => {
            const pVisual = PRINCIPLE_VISUALS[index % PRINCIPLE_VISUALS.length];
            const PIcon = pVisual.icon;
            return (
            <Card
              key={principle.title}
              padding="none"
              className="flex flex-col gap-1.5 rounded-2xl border-zinc-200 dark:border-zinc-800 bg-white p-5 transition-colors duration-200 hover:border-zinc-400 sm:p-6"
            >
              <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-foreground tracking-tight">
                <PIcon size={18} strokeWidth={1.75} className={`shrink-0 ${pVisual.iconColor}`} aria-hidden="true" />
                <span>{principle.title}</span>
              </h3>
              <p className="text-sm leading-6 text-foreground-muted">
                {principle.description}
              </p>
            </Card>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}