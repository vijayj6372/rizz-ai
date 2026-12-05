"use client";

import React from "react";
import {
  MessageSquare,
  Zap,
  Heart,
  Brain,
  Image,
  Users,
  Shield,
  Sparkles,
  Target,
  Palette,
  Mic2,
  Gamepad2,
  ArrowRight,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { AssessmentQuizWidget } from "@/components/landing/AssessmentQuizWidget";

const features = [
  {
    category: "Chat Assistant",
    icon: MessageSquare,
    color: "primary",
    href: "/upload-screenshot",
    tools: [
      {
        name: "Smart Reply Generator",
        desc: "Upload a screenshot → get 3 contextual replies in Witty, Smooth, or Bold styles",
        icon: Zap,
        badge: "Most Popular",
      },
      {
        name: "Conversation Reviver",
        desc: "Paste a dead chat → get openers that actually get responses",
        icon: Target,
      },
      {
        name: "Opener from Bio",
        desc: "Turn any profile bio into a personalized first message",
        icon: Heart,
      },
      {
        name: "Rizz Decoder",
        desc: "Analyze their texts for interest level, red flags & reply timing",
        icon: Brain,
      },
    ],
  },
  {
    category: "Looksmaxing AI",
    icon: Image,
    color: "accent",
    href: "/looksmaxing",
    tools: [
      {
        name: "Facial Harmony Score",
        desc: "AI analyzes symmetry, proportions & golden ratio — get a score + breakdown",
        icon: Target,
        badge: "New",
      },
      {
        name: "Best Photo Selector",
        desc: "Upload 5+ photos → AI picks your most attractive lineup for dating apps",
        icon: Image,
      },
      {
        name: "Style & Grooming Tips",
        desc: "Personalized hair, beard, skincare & fashion recommendations for your face shape",
        icon: Sparkles,
      },
      {
        name: "Vibe Check",
        desc: "Rate your photos for: trustworthy, attractive, fun, intelligent, dominant",
        icon: Palette,
      },
    ],
  },
  {
    category: "Couple Games",
    icon: Users,
    color: "secondary",
    href: "/couple-games",
    tools: [
      {
        name: "This or That",
        desc: "Quick-fire preference game — discover compatibility in 2 minutes",
        icon: Gamepad2,
        badge: "Hot",
      },
      {
        name: "Never Have I Ever",
        desc: "Spicy, sweet, or deep — 200+ questions for any relationship stage",
        icon: Sparkles,
      },
      {
        name: "Would You Rather",
        desc: "Hypothetical scenarios that reveal values & spark debate",
        icon: Brain,
      },
      {
        name: "Deep Questions",
        desc: "36 questions to fall in love (or deepen your bond)",
        icon: Heart,
      },
      {
        name: "Love Language Test",
        desc: "Discover each other's love languages with interactive scenarios",
        icon: Target,
      },
      {
        name: "Compatibility Quiz",
        desc: "Big Five personality + values alignment → detailed rapport report",
        icon: Brain,
      },
    ],
  },
  {
    category: "Free Tools",
    icon: Shield,
    color: "success",
    href: "/fun-features",
    tools: [
      {
        name: "Pickup Line Generator",
        desc: "5 styles: Cheesy, Smooth, Funny, Intellectual, Spicy — infinite variations",
        icon: MessageSquare,
      },
      {
        name: "Love Calculator",
        desc: "Name compatibility + numerology + planetary alignment = your % match",
        icon: Heart,
      },
      {
        name: "Voice Rizz Analyzer",
        desc: "Record 10 seconds → get feedback on tone, pace, confidence & charm",
        icon: Mic2,
        badge: "Beta",
      },
      {
        name: "Date Idea Generator",
        desc: "Filter by budget, vibe, location & season → curated plans with links",
        icon: Target,
      },
    ],
  },
];

export function FeatureGridSection() {
  return (
    <section className="py-20 lg:py-28 bg-white/55 backdrop-blur-sm border-y border-[#D5DFF8]/70">
      <div className="container-default">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground mb-4">
            Everything you need to level up your dating life
          </h2>
          <p className="text-body-lg text-foreground-muted leading-relaxed">
            Four powerful toolkits, 15+ AI features, all free. No login. No data collection. Just results.
          </p>
        </div>

        {/* Feature Categories */}
        <div className="space-y-16">
          {features.map((category, catIndex) => (
            <div key={category.category} className="group">
              {/* Category Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-background-alt)] flex items-center justify-center">
                    <category.icon className={`w-6 h-6 text-${category.color}`} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-heading-md font-extrabold text-foreground">{category.category}</h3>
                    <p className="text-body-sm text-foreground-muted mt-0.5">
                      {category.tools.length} AI tools • All free • In-browser
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  asChild
                >
                  <Link href={category.href}>Explore →</Link>
                </Button>
              </div>

              {/* Tools Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.tools.map((tool, toolIndex) => (
                  <Card
                    key={tool.name}
                    variant="interactive"
                    padding="lg"
                    className="group relative overflow-hidden"
                  >
                    {/* Accent Bar */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal"
                      aria-hidden="true"
                    />

                    {/* Icon */}
                    <div className="w-10 h-10 rounded-xl bg-[var(--color-bg-background-alt)] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-normal">
                      <tool.icon className={`w-5 h-5 text-${category.color}`} aria-hidden="true" />
                    </div>

                    {/* Badge */}
                    {tool.badge && (
                      <Badge variant="primary" size="xs" className="mb-3">
                        {tool.badge}
                      </Badge>
                    )}

                    {/* Content */}
                    <h4 className="text-label-lg font-semibold text-foreground mb-2">{tool.name}</h4>
                    <p className="text-body-sm text-foreground-muted leading-relaxed">{tool.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Social Assessment Quiz */}
        <div className="mt-16 max-w-3xl mx-auto">
          <AssessmentQuizWidget />
        </div>
      </div>
    </section>
  );
}