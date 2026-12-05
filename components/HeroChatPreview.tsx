"use client";

import React, { useState } from "react";
import { Sparkles, Copy, Check, Send, Flame, Zap, Shield, Heart, ArrowRight } from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface ReplyOption {
  id: string;
  tone: string;
  badge: string;
  emoji: string;
  text: string;
  color: string;
  badgeVariant: "primary" | "secondary" | "accent" | "success" | "warning" | "destructive" | "outline";
}

const REPLIES: ReplyOption[] = [
  {
    id: "smooth",
    tone: "Smooth & Charming",
    badge: "Most Popular",
    emoji: "🍸",
    text: "Let's put it this way: I make a mean homemade pasta, but you have to promise to bring the wine.",
    color: "primary",
    badgeVariant: "primary",
  },
  {
    id: "witty",
    tone: "Playful & Witty",
    badge: "High Tease",
    emoji: "😏",
    text: "I only burn things when I'm distracted by someone cute. So tonight's dinner might be in danger.",
    color: "secondary",
    badgeVariant: "secondary",
  },
  {
    id: "bold",
    tone: "Bold & Flirty",
    badge: "Direct Spark",
    emoji: "🔥",
    text: "Come over and test me. Worst case, we burn the food and order takeout with a great story.",
    color: "accent",
    badgeVariant: "accent",
  },
];

export function HeroChatPreview() {
  const [selectedReply, setSelectedReply] = useState<string>("smooth");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const handleCopy = async (reply: ReplyOption) => {
    try {
      await navigator.clipboard.writeText(reply.text);
    } catch {
      // fallback
    }
    playClickSound();
    setCopiedId(reply.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleSendToChat = (text: string) => {
    playClickSound();
    setSentMessage(text);
  };

  const activeReply = REPLIES.find((r) => r.id === selectedReply) || REPLIES[0];

  return (
    <Card variant="elevated" padding="none" className="w-full max-w-[540px] mx-auto overflow-hidden">
      {/* Dating App Top Bar */}
      <div className="bg-background-alt px-4 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-[15px] shadow-sm">
              C
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-surface" aria-label="Online" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[15px] text-foreground">Chloe, 23</span>
              <Badge variant="success" size="sm">
                <Check className="w-3 h-3" />
              </Badge>
            </div>
            <p className="text-[11px] text-foreground-muted m-0 leading-tight">
              Matched on Hinge • Active now
            </p>
          </div>
        </div>

        <Badge variant="primary" className="gap-1.5">
          <Sparkles className="w-3 h-3" />
          <span className="text-xs font-bold">AI Active</span>
        </Badge>
      </div>

      {/* Conversation Area */}
      <div className="p-4 sm:p-5 bg-background/50 flex flex-col gap-3 min-h-[170px]">
        {/* Match Message */}
        <div className="flex items-start gap-2.5 max-w-[85%]">
          <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[12px] font-bold shrink-0 mt-0.5">
            C
          </div>
          <Card variant="default" padding="sm" className="flex-1">
            <p className="text-[13.5px] text-foreground m-0 leading-relaxed font-medium">
              Honestly, your bio made me laugh out loud 😂 but do you actually cook or is that just for the profile photos?
            </p>
            <span className="text-[10px] text-foreground-muted block mt-1 text-right">2:14 PM</span>
          </Card>
        </div>

        {/* Sent message if user clicked insert */}
        {sentMessage && (
          <div className="flex items-end justify-end gap-2 max-w-[90%] ml-auto animate-in fade-in slide-in-from-bottom-2 duration-200">
            <Card variant="default" padding="sm" className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
              <p className="text-[13.5px] m-0 leading-relaxed font-medium">
                {sentMessage}
              </p>
              <span className="text-[10px] text-primary-foreground/80 block mt-1 text-right">Just now • Delivered</span>
            </Card>
          </div>
        )}

        {/* AI Analyzing Status Indicator */}
        {!sentMessage && (
          <Card variant="default" padding="xs" className="bg-primary/5 border-primary/20 text-primary self-start animate-pulse flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="text-[11px] font-semibold">RizzAI identified opening • 3 high-impact replies ready</span>
          </Card>
        )}
      </div>

      {/* RizzAI Suggestion Drawer */}
      <div className="p-4 sm:p-5 bg-surface border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[12px] font-extrabold uppercase tracking-wider text-foreground">
              Choose Generated Reply
            </span>
          </div>
          <span className="text-[11px] font-medium text-foreground-muted">Tap to test tone</span>
        </div>

        {/* Style selection cards */}
        <div className="flex flex-col gap-2.5">
          {REPLIES.map((reply) => {
            const isSelected = selectedReply === reply.id;
            const isCopied = copiedId === reply.id;

            return (
              <Card
                key={reply.id}
                variant={isSelected ? "interactive" : "interactive"}
                padding="md"
                className={`cursor-pointer flex flex-col gap-2 transition-all duration-200 ${
                  isSelected
                    ? "bg-primary/5 border-primary shadow-md ring-2 ring-primary/20"
                    : ""
                }`}
                onClick={() => {
                  playClickSound();
                  setSelectedReply(reply.id);
                }}
                role="radio"
                aria-checked={isSelected}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px]">{reply.emoji}</span>
                    <span className="text-[12px] font-bold text-foreground">
                      {reply.tone}
                    </span>
                    <Badge variant={reply.badgeVariant} size="sm">
                      {reply.badge}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      variant={isCopied ? "success" : "ghost"}
                      size="xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(reply);
                      }}
                      aria-label={isCopied ? "Copied to clipboard" : `Copy ${reply.tone} reply`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span className="hidden sm:inline">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span className="hidden sm:inline">Copy</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <p className="text-[13px] text-foreground-muted m-0 leading-relaxed font-normal">
                  &ldquo;{reply.text}&rdquo;
                </p>
              </Card>
            );
          })}
        </div>

        {/* Action button inside preview */}
        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-foreground-muted font-medium">
            <Shield className="w-3.5 h-3.5 text-success" />
            <span>Zero screenshot storage</span>
          </div>

          <Button
            size="sm"
            rightIcon={<Send className="w-3.5 h-3.5" />}
            onClick={() => handleSendToChat(activeReply.text)}
            aria-label="Preview selected reply in chat"
          >
            Preview in Chat
          </Button>
        </div>
      </div>
    </Card>
  );
}