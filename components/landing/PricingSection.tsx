"use client";

import React from "react";
import { Check, X, Sparkles, Shield, Zap, Heart, Brain, Image, Users, Crown, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

const plans = [
  {
    name: "Free Forever",
    price: "$0",
    period: "/month",
    description: "Everything you need to start",
    color: "primary",
    features: [
      { name: "Unlimited AI replies", included: true },
      { name: "All 4 reply styles (Witty, Smooth, Bold, Wholesome)", included: true },
      { name: "Facial Harmony Score (3 scans/day)", included: true },
      { name: "Best Photo Selector", included: true },
      { name: "All 6 Couple Games", included: true },
      { name: "10+ Free Tools (Pickup lines, Love calc, Date ideas)", included: true },
      { name: "50+ Languages", included: true },
      { name: "Priority processing", included: false },
      { name: "Advanced Looksmaxing (Vibe check, Style tips)", included: false },
      { name: "Voice Rizz Analyzer", included: false },
      { name: "Export chat history", included: false },
      { name: "No ads", included: false },
    ],
    cta: "Start Free",
    href: "/upload-screenshot",
    popular: false,
  },
  {
    name: "Pro",
    price: "$4.99",
    period: "/month",
    description: "For serious daters who want an edge",
    color: "accent",
    features: [
      { name: "Unlimited AI replies", included: true },
      { name: "All 4 reply styles + 6 premium styles", included: true },
      { name: "Unlimited Facial Harmony scans", included: true },
      { name: "Best Photo Selector + AI photo enhancer", included: true },
      { name: "All 6 Couple Games + premium question packs", included: true },
      { name: "10+ Free Tools + Voice Rizz Analyzer", included: true },
      { name: "50+ Languages", included: true },
      { name: "Priority processing", included: true },
      { name: "Advanced Looksmaxing (Vibe check, Style tips, Grooming guide)", included: true },
      { name: "Voice Rizz Analyzer (unlimited)", included: true },
      { name: "Export chat history (PDF, JSON)", included: true },
      { name: "No ads", included: true },
    ],
    cta: "Upgrade to Pro",
    href: "/upload-screenshot",
    popular: true,
    badge: "Best Value",
  },
];

const comparisonRows = [
  { feature: "AI Chat Replies", free: "Unlimited", pro: "Unlimited + Premium Styles" },
  { feature: "Looksmaxing Scans", free: "3/day", pro: "Unlimited" },
  { feature: "Photo Analysis", free: "Basic", pro: "Advanced + Enhancer" },
  { feature: "Couple Games", free: "All 6", pro: "All + Premium Packs" },
  { feature: "Free Tools", free: "10+", pro: "All + Voice Analyzer" },
  { feature: "Languages", free: "50+", pro: "50+" },
  { feature: "Processing Speed", free: "Standard", pro: "Priority" },
  { feature: "Export & History", free: "—", pro: "Full Export" },
  { feature: "Ads", free: "Minimal", pro: "None" },
  { feature: "Support", free: "Community", pro: "Priority Email" },
];

export function PricingSection() {
  return (
    <section className="py-20 lg:py-28 bg-background-alt border-y border-border">
      <div className="container-default">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            <Sparkles className="w-3 h-3 mr-1.5" />
            Simple, transparent pricing
          </Badge>
          <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground mb-4">
            Free forever. Pro if you want more.
          </h2>
          <p className="text-body-lg text-foreground-muted leading-relaxed">
            No hidden fees. No auto-renew surprises. Cancel anytime. The free tier is genuinely useful — not a trial.
          </p>
        </div>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              variant={plan.popular ? "elevated" : "outline"}
              padding="xl"
              className={`relative flex flex-col h-full ${plan.popular ? "ring-2 ring-primary/50 shadow-primary/10" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="primary" className="gap-1.5">
                    <Crown className="w-3 h-3" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-heading-md font-extrabold text-foreground mb-2">{plan.name}</h3>
                <p className="text-body-md text-foreground-muted">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-display-xl font-extrabold text-foreground">{plan.price}</span>
                <span className="text-body-lg text-foreground-muted">{plan.period}</span>
              </div>

              <Button
                variant={plan.popular ? "primary" : "outline"}
                size="lg"
                fullWidth
                className="mb-8"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                asChild
              >
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>

              {/* Features List */}
              <ul className="space-y-3 flex-1" role="list">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <X className="w-5 h-5 text-border flex-shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span className={`text-body-sm ${feature.included ? "text-foreground" : "text-foreground-muted line-through"}`}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Detailed Comparison */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-heading-md font-extrabold text-foreground text-center mb-8">
            Detailed comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left" role="table">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 font-semibold text-foreground">Feature</th>
                  <th className="pb-3 font-semibold text-foreground text-center">Free</th>
                  <th className="pb-3 font-semibold text-foreground text-center">Pro</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr key={row.feature} className={`border-b border-border/50 ${index % 2 === 0 ? "bg-background/50" : ""}`}>
                    <td className="py-4 font-medium text-foreground">{row.feature}</td>
                    <td className="py-4 text-center text-foreground-muted">{row.free}</td>
                    <td className="py-4 text-center text-foreground font-medium">{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ / Guarantee */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          {[
            { icon: Shield, title: "Cancel anytime", desc: "No contracts. No hassle. One click to cancel or downgrade." },
            { icon: Zap, title: "Instant activation", desc: "Pro features unlock immediately after payment. No waiting." },
            { icon: Heart, title: "7-day refund", desc: "Not satisfied? Email us within 7 days for a full refund." },
          ].map((item, index) => (
            <Card key={item.title} variant="default" padding="lg" className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-background-alt)] flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-label-lg font-semibold text-foreground mb-2">{item.title}</h4>
              <p className="text-body-sm text-foreground-muted">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}