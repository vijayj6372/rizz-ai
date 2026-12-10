import React from "react";
import {
  MessageSquare,
  Zap,
  Heart,
  Brain,
  Image,
  Users,
  Shield,
  SlidersHorizontal,
  Flame,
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
        icon: SlidersHorizontal,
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
        icon: Flame,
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
    <section className="py-20 lg:py-28 bg-white border-y border-zinc-200 dark:border-zinc-800">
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
                <div>
                  <h3 className="inline-flex items-center gap-2.5 text-heading-md font-extrabold text-foreground tracking-tight">
                    <category.icon size={20} strokeWidth={1.75} className={`shrink-0 text-${category.color}`} aria-hidden="true" />
                    <span>{category.category}</span>
                  </h3>
                  <p className="text-body-sm text-foreground-muted mt-0.5">
                    {category.tools.length} AI tools • All free • In-browser
                  </p>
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
                    variant="outline"
                    padding="lg"
                    className="group relative border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 transition-colors"
                  >
                    {/* Badge */}
                    {tool.badge && (
                      <Badge variant="primary" size="xs" className="mb-3">
                        {tool.badge}
                      </Badge>
                    )}

                    {/* Content */}
                    <h4 className="inline-flex items-center gap-2 text-label-lg font-semibold text-foreground mb-2">
                      <tool.icon size={16} strokeWidth={1.75} className={`shrink-0 text-${category.color}`} aria-hidden="true" />
                      <span>{tool.name}</span>
                    </h4>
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