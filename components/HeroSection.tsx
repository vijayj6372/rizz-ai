"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  RefreshCw,
  Flame,
  ShieldCheck,
  Zap,
  Users,
  Heart,
  Image,
  Gamepad2,
  MessageSquare,
} from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface ChatScenario {
  sender: string;
  avatar: string;
  appBadge: string;
  incomingText: string;
  time: string;
  replies: {
    id: string;
    style: string;
    text: string;
    vibe: string;
    confidence: string;
    badgeType: "primary" | "secondary" | "accent" | "success" | "warning" | "destructive" | "outline";
  }[];
}

const DEMO_SCENARIOS: ChatScenario[] = [
  {
    sender: "Elena",
    avatar: "👩‍🦰",
    appBadge: "Hinge Match",
    incomingText: "I bet you say that to all the girls on here 🙄",
    time: "Just now",
    replies: [
      {
        id: "r1",
        style: "Smooth",
        text: "Only the ones with impeccable taste in music and questionable taste in dating apps.",
        vibe: "Charismatic & playful",
        confidence: "98% Match Rate",
        badgeType: "primary",
      },
      {
        id: "r2",
        style: "Witty",
        text: "Actually, my lawyer advised me not to answer that without seeing your Spotify Wrapped first.",
        vibe: "Clever comeback",
        confidence: "95% Match Rate",
        badgeType: "secondary",
      },
      {
        id: "r3",
        style: "Flirty",
        text: "Just the cute ones who look like trouble. So... you're definitely not in the clear 😉",
        vibe: "Bold & confident",
        confidence: "96% Match Rate",
        badgeType: "accent",
      },
    ],
  },
  {
    sender: "Maya",
    avatar: "✨",
    appBadge: "Tinder Match",
    incomingText: "So what's someone like you doing on a dating app on a Friday night?",
    time: "2m ago",
    replies: [
      {
        id: "r4",
        style: "Smooth",
        text: "Conducting field research on whether anyone on here can keep up with my banter. You're winning so far.",
        vibe: "High confidence",
        confidence: "97% Match Rate",
        badgeType: "primary",
      },
      {
        id: "r5",
        style: "Witty",
        text: "Waiting for an attractive stranger to ask me questions I don't have prepared answers for. Your turn.",
        vibe: "Playful intrigue",
        confidence: "94% Match Rate",
        badgeType: "secondary",
      },
      {
        id: "r6",
        style: "Flirty",
        text: "Honestly? Just holding out hope that I'd find an excuse to delete this app tonight.",
        vibe: "Direct & romantic",
        confidence: "99% Match Rate",
        badgeType: "accent",
      },
    ],
  },
  {
    sender: "Chloe",
    avatar: "🌸",
    appBadge: "Bumble Match",
    incomingText: "Your dog is ridiculously cute. Tell me everything about him 🐶",
    time: "5m ago",
    replies: [
      {
        id: "r7",
        style: "Smooth",
        text: "He's an expert wingman, but he warned me you might steal both of our hearts.",
        vibe: "Wholesome charm",
        confidence: "98% Match Rate",
        badgeType: "primary",
      },
      {
        id: "r8",
        style: "Witty",
        text: "He only does meet-and-greets if there's good coffee and an attractive girl involved. When are you free?",
        vibe: "Date invitation",
        confidence: "99% Match Rate",
        badgeType: "secondary",
      },
      {
        id: "r9",
        style: "Flirty",
        text: "He said he likes you already, but I told him I get to make the final call after our first drink.",
        vibe: "Confident flirt",
        confidence: "95% Match Rate",
        badgeType: "accent",
      },
    ],
  },
];

const badgeVariants = {
  primary: "primary",
  secondary: "secondary",
  accent: "accent",
  success: "success",
  warning: "warning",
  destructive: "destructive",
  outline: "outline",
} as const;

export function HeroSection() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selectedReplyIndex, setSelectedReplyIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isRotating, setIsRotating] = useState(false);

  const scenario = DEMO_SCENARIOS[scenarioIndex];
  const selectedReply = scenario.replies[selectedReplyIndex] || scenario.replies[0];

  const handleNextScenario = useCallback(() => {
    playClickSound();
    setIsRotating(true);
    setTimeout(() => {
      setScenarioIndex((prev) => (prev + 1) % DEMO_SCENARIOS.length);
      setSelectedReplyIndex(0);
      setCopied(false);
      setIsRotating(false);
    }, 150);
  }, []);

  const handleCopy = useCallback(async (text: string) => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-background">
      {/* Ambient background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] animate-float" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[150px] animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container-default relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-12 lg:mb-16">
          {/* Eyebrow */}
          <Badge variant="primary" className="mb-6 inline-flex items-center gap-2 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">
              YOUR AI-POWERED DIGITAL WINGMAN
            </span>
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl lg:text-5xl lg:leading-[1.1] font-bold text-foreground mb-6 max-w-3xl">
            Make every conversation a little more{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
              interesting.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-lg leading-relaxed text-foreground-muted max-w-2xl mb-8 font-normal">
            Find your words, break the ice, discover your style and explore a collection of
            AI-powered tools designed for modern dating.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
            <Button
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
              asChild
              fullWidth={false}
            >
              <Link href="/upload-screenshot" onClick={() => playClickSound()}>
                Try AI Wingman
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              asChild
              fullWidth={false}
            >
              <a href="#tools" onClick={() => playClickSound()}>
                Explore All Tools
              </a>
            </Button>
          </div>

          {/* Trust / Privacy Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 text-sm font-semibold text-foreground-muted">
            <Badge variant="success" className="gap-1.5">
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>100% Free Online</span>
            </Badge>
            <Badge variant="success" className="gap-1.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>No Sign-up or Credit Card</span>
            </Badge>
            <Badge variant="primary" className="gap-1.5">
              <Zap className="w-4 h-4" aria-hidden="true" />
              <span>Instant AI Reply Generation</span>
            </Badge>
          </div>
        </div>

        {/* ── Product Preview Visual ── */}
        <div className="relative max-w-3xl mx-auto">
          {/* Decorative floating stats cards */}
          <Card variant="elevated" padding="md" className="hidden md:flex absolute -left-12 top-16 items-center gap-3 z-20 animate-fade-in">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-foreground-subtle uppercase tracking-wider">
                Match Conversion
              </div>
              <div className="text-lg font-extrabold text-foreground">
                +3.8x More Dates
              </div>
            </div>
          </Card>

          <Card variant="elevated" padding="md" className="hidden md:flex absolute -right-12 bottom-16 items-center gap-3 z-20 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
              <Flame className="w-5 h-5 fill-current" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-foreground-subtle uppercase tracking-wider">
                AI Wingman Active
              </div>
              <div className="text-lg font-extrabold text-foreground">
                98.6% Response Rate
              </div>
            </div>
          </Card>

          {/* Main App Preview Window */}
          <Card
            variant="elevated"
            padding="lg"
            className={`relative transition-all duration-200 ${
              isRotating ? "opacity-60 scale-[0.99]" : "opacity-100 scale-100"
            }`}
          >
            {/* Window Top Bar / Status */}
            <div className="flex items-center justify-between pb-4 border-b border-border mb-5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-full bg-background-alt border border-border flex items-center justify-center text-xl shadow-sm">
                    {scenario.avatar}
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-surface" aria-label="Online" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold text-foreground">
                      {scenario.sender}
                    </span>
                    <Badge variant="secondary" size="xs">
                      {scenario.appBadge}
                    </Badge>
                  </div>
                  <span className="text-xs font-medium text-foreground-muted">
                    Active now • Waiting for reply
                  </span>
                </div>
              </div>

              {/* Shuffle Scenario button */}
              <Button
                variant="ghost"
                size="xs"
                rightIcon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={handleNextScenario}
                title="Shuffle conversation prompt"
                aria-label="Try another chat scenario"
              >
                <span className="hidden sm:inline">Try Another Chat</span>
              </Button>
            </div>

            {/* Fictional incoming chat bubble */}
            <div className="flex flex-col items-start gap-1 mb-6 text-left">
              <div className="text-xs font-bold text-foreground-subtle px-1">
                {scenario.sender} sent:
              </div>
              <div className="bg-background-alt border border-border text-foreground px-4 py-3 rounded-2xl rounded-tl-sm text-base font-medium max-w-[90%] sm:max-w-[80%] shadow-sm">
                {scenario.incomingText}
              </div>
            </div>

            {/* AI Generated Reply Styles Showcase */}
            <div className="text-left mb-3">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-foreground">
                    AI Wingman Suggestions
                  </span>
                </div>
                <span className="text-xs font-bold text-foreground-muted">
                  Tap style to preview
                </span>
              </div>

              {/* 3 Reply Style Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4" role="radiogroup" aria-label="Select reply style">
                {scenario.replies.map((reply, idx) => {
                  const isSelected = selectedReplyIndex === idx;
                  return (
                    <Card
                      key={reply.id}
                      variant={isSelected ? "interactive" : "interactive"}
                      padding="md"
                      className={`cursor-pointer flex flex-col justify-between transition-all duration-150 ${
                        isSelected
                          ? "bg-surface border-primary shadow-md ring-2 ring-primary/20"
                          : ""
                      }`}
                      onClick={() => {
                        playClickSound();
                        setSelectedReplyIndex(idx);
                        setCopied(false);
                      }}
                      role="radio"
                      aria-checked={isSelected}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <Badge variant={badgeVariants[reply.badgeType]} size="xs">
                            {reply.style}
                          </Badge>
                          <span className="text-[10px] font-bold text-foreground-muted">
                            {reply.confidence}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-foreground leading-snug line-clamp-3">
                          &ldquo;{reply.text}&rdquo;
                        </p>
                      </div>
                      <span className="text-[10px] font-semibold text-foreground-subtle mt-2 block">
                        Vibe: {reply.vibe}
                      </span>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Active Selected Reply Preview with Copy Interaction */}
            <Card variant="default" padding="md" className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-primary/20 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-primary uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Selected: {selectedReply.style} Reply</span>
                  </div>
                  <div className="text-base font-semibold text-foreground leading-relaxed">
                    &ldquo;{selectedReply.text}&rdquo;
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={copied ? "success" : "primary"}
                  onClick={() => handleCopy(selectedReply.text)}
                  aria-label={copied ? "Copied to clipboard" : `Copy ${selectedReply.style} reply to clipboard`}
                  className="flex-shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Reply</span>
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </Card>
        </div>
      </div>
    </section>
  );
}