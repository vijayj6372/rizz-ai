"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Copy, Check, MessageSquare, Send, X, Loader2, Heart, Zap, ArrowRight } from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";

const styleOptions = [
  { id: "witty", label: "Witty", icon: Sparkles, desc: "Clever & playful" },
  { id: "smooth", label: "Smooth", icon: Heart, desc: "Charming & confident" },
  { id: "bold", label: "Bold", icon: Zap, desc: "Direct & high-intent" },
  { id: "wholesome", label: "Wholesome", icon: MessageSquare, desc: "Warm & genuine" },
];

const sampleInputs = [
  "They said: \"Haha that profile photo is giving main character energy\"",
  "You matched! Their bio: \"Professional napper, amateur chef, dog mom 🐕\"",
  "You: \"How was your weekend?\"\nThem: \"Good\"\nYou: \"...\"",
  "They sent a photo of their dog with no caption",
  "Match asked: \"What's your ideal Sunday?\"",
];

const generateMockReply = (input: string, style: string): string => {
  const replies: Record<string, Record<string, string>> = {
    witty: {
      default: "\"Main character? I thought I was the NPC you're supposed to talk to 😎\"",
      bio: "\"Professional napper? We should compare schedules. I'm Olympic level.\"",
      dead: "\"Good weekend? That's it? I need details — rate it 1-10 with reasoning.\"",
      dog: "\"Your dog has better game than me. What's their secret?\"",
      sunday: "\"Ideal Sunday: pancakes, zero alarms, and someone to argue about the last syrup with 🥞\"",
    },
    smooth: {
      default: "\"Only because you're the co-star I've been looking for 🎬\"",
      bio: "\"Dog mom + amateur chef = my ideal Sunday. What's the pup's name?\"",
      dead: "\"I'm getting 'mysterious vibes' — spill the tea or I'll assume you fought a bear.\"",
      dog: "\"Cute dog. Do they approve of potential dates or should I win them over first?\"",
      sunday: "\"Coffee in bed, good music, and zero obligations. You?\"",
    },
    bold: {
      default: "\"Skip the small talk — drinks this week? I know a spot.\"",
      bio: "\"Your dog looks like they have better taste than me. Prove me wrong.\"",
      dead: "\"Let's fix this: drinks Thursday? I'll bring the conversation.\"",
      dog: "\"Drinks this week? I'll bring treats for the dog.\"",
      sunday: "\"Drinks Sunday evening? I'll pick the place.\"",
    },
    wholesome: {
      default: "\"That made me genuinely smile. Main character energy recognized ✨\"",
      bio: "\"Your bio sounds like my kind of person. Dog's name?\"",
      dead: "\"Hey, no pressure — just wanted to say your profile stood out 😊\"",
      dog: "\"Aww, what's their name? I'm a sucker for dog photos.\"",
      sunday: "\"Slow morning, good book, maybe a walk. Simple but perfect.\"",
    },
  };

  let key = "default";
  if (input.includes("bio")) key = "bio";
  else if (input.includes("Good") && input.includes("...")) key = "dead";
  else if (input.includes("dog")) key = "dog";
  else if (input.includes("Sunday")) key = "sunday";

  return replies[style]?.[key] || replies[style].default;
};

export function InteractiveDemoSection() {
  const [userInput, setUserInput] = useState(sampleInputs[0]);
  const [activeStyle, setActiveStyle] = useState("witty");
  const [generatedReply, setGeneratedReply] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inputIndex, setInputIndex] = useState(0);
  const textareaRef = useRef<HTMLInputElement>(null);

  const handleGenerate = async () => {
    if (!userInput.trim() || isGenerating) return;
    playClickSound();
    setIsGenerating(true);
    setGeneratedReply("");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    const reply = generateMockReply(userInput, activeStyle);
    setGeneratedReply(reply);
    setIsGenerating(false);
  };

  const handleCopy = async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText(generatedReply);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleSampleClick = (index: number) => {
    playClickSound();
    setInputIndex(index);
    setUserInput(sampleInputs[index]);
    setGeneratedReply("");
    setCopied(false);
  };

  return (
    <section className="py-20 lg:py-28 bg-background-alt border-y border-border">
      <div className="container-default">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="secondary" className="mb-4">
            <Sparkles className="w-3 h-3 mr-1.5" />
            Live Demo — Try it right here
          </Badge>
          <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground mb-4">
            Paste any chat → Get instant replies
          </h2>
          <p className="text-body-lg text-foreground-muted leading-relaxed">
            No login, no wait. Just pick a style and copy the reply that feels like you.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Input Panel */}
          <div className="lg:col-span-5">
            <Card variant="elevated" padding="lg" className="h-full sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-heading-sm font-extrabold text-foreground">Your Conversation</h3>
                <Badge variant="outline" size="sm">
                  <MessageSquare className="w-3 h-3 mr-1" />
                  Screenshot upload on full tool
                </Badge>
              </div>

              <Input
                ref={textareaRef}
                label="Paste a message, bio, or conversation"
                placeholder="Paste their message, their bio, or your conversation here..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="mb-6 font-mono text-sm"
                leftIcon={<MessageSquare className="w-4 h-4" />}
              />

              {/* Sample Buttons */}
              <div className="mb-6">
                <label className="text-label-sm font-semibold text-foreground-muted mb-3 block">
                  Or try a sample scenario:
                </label>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Sample scenarios">
                  {sampleInputs.map((sample, index) => (
                    <button
                      key={index}
                      onClick={() => handleSampleClick(index)}
                      role="radio"
                      aria-checked={inputIndex === index}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                        inputIndex === index
                          ? "bg-primary text-primary-foreground border-primary shadow-xs"
                          : "bg-background text-foreground-muted border-border hover:border-primary/50"
                      }`}
                      title={sample.length > 30 ? sample.substring(0, 30) + "..." : sample}
                    >
                      {sample.length > 25 ? sample.substring(0, 25) + "..." : sample}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Tabs */}
              <div className="mb-6">
                <label className="text-label-sm font-semibold text-foreground-muted mb-3 block">
                  Choose reply style:
                </label>
                <Tabs defaultValue={activeStyle} onValueChange={setActiveStyle}>
                  <TabsList className="grid grid-cols-4 gap-1" aria-label="Reply style">
                    {styleOptions.map((style) => (
                      <TabsTrigger
                        key={style.id}
                        value={style.id}
                        className="py-2.5 px-2 text-xs gap-1"
                      >
                        <span className="w-5 h-5 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                          <style.icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="hidden sm:inline">{style.label}</span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
                <p className="text-caption text-foreground-muted mt-2 text-center">
                  {styleOptions.find((s) => s.id === activeStyle)?.desc}
                </p>
              </div>

              {/* Generate Button */}
              <Button
                size="lg"
                fullWidth
                onClick={handleGenerate}
                disabled={isGenerating || !userInput.trim()}
                rightIcon={isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              >
                {isGenerating ? "Generating..." : "Generate Reply"}
              </Button>

              <p className="text-caption text-foreground-muted text-center mt-4">
                100% client-side • No data stored • Works offline
              </p>
            </Card>
          </div>

          {/* Right: Output Panel */}
          <div className="lg:col-span-7">
            <Card variant="elevated" padding="none" className="h-full min-h-[400px] overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-border bg-background-alt">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-label-md font-semibold text-foreground-muted">RizzAI Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="primary" size="sm">
                    <Sparkles className="w-3 h-3 mr-1" />
                    {styleOptions.find((s) => s.id === activeStyle)?.label}
                  </Badge>
                </div>
              </div>

              <div className="p-6 h-[calc(100%-60px)] flex flex-col">
                {generatedReply ? (
                  <>
                    <div className="flex-1 flex items-start">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Sparkles className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="bg-surface border border-border rounded-2xl p-5 relative">
                          <p className="text-body-lg text-foreground leading-relaxed whitespace-pre-wrap">"{generatedReply}"</p>
                          <button
                            onClick={handleCopy}
                            className="absolute top-3 right-3 p-2 rounded-lg bg-background/80 hover:bg-background text-foreground-muted hover:text-primary transition-colors"
                            aria-label={copied ? "Copied!" : "Copy reply"}
                          >
                            {copied ? (
                              <Check className="w-5 h-5 text-success" />
                            ) : (
                              <Copy className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                        <div className="flex items-center gap-3 mt-4">
                          <Button variant="ghost" size="sm" onClick={handleCopy} disabled={copied} rightIcon={copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}>
                            {copied ? "Copied!" : "Copy"}
                          </Button>
                          <Button variant="ghost" size="sm" onClick={handleGenerate} rightIcon={<Loader2 className="w-3.5 h-3.5" />}>
                            Regenerate
                          </Button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center text-foreground-muted">
                      <div className="w-16 h-16 rounded-2xl bg-background-alt flex items-center justify-center mx-auto mb-4">
                        <Sparkles className="w-8 h-8 text-primary/50" />
                      </div>
                      <h4 className="text-heading-sm font-semibold text-foreground mb-2">Your reply appears here</h4>
                      <p className="text-body-md max-w-xs mx-auto">
                        Paste a conversation on the left, pick a style, and hit generate.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 rounded-xl bg-background border border-border">
                <div className="text-display-sm font-extrabold text-primary">~800ms</div>
                <div className="text-caption text-foreground-muted">Avg response time</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-background border border-border">
                <div className="text-display-sm font-extrabold text-accent">3 styles</div>
                <div className="text-caption text-foreground-muted">Per generation</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-background border border-border">
                <div className="text-display-sm font-extrabold text-success">100%</div>
                <div className="text-caption text-foreground-muted">Private & local</div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Tool CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />} asChild>
            <Link href="/upload-screenshot">Open Full Chat Assistant →</Link>
          </Button>
          <p className="text-caption text-foreground-muted mt-3">
            Full version: screenshot upload, conversation history, 10+ reply styles, export options
          </p>
        </div>
      </div>
    </section>
  );
}