"use client";

import React, { useState } from "react";
import { ChevronDown, Sparkles, Shield, Zap, Heart, Brain, Image, Users, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const faqs = [
  {
    category: "Getting Started",
    icon: Sparkles,
    questions: [
      {
        q: "Do I need to create an account to use RizzAI?",
        a: "Nope! Everything works instantly without any login. Just open the tool you want and start. Your data stays in your browser — we never see it.",
      },
      {
        q: "Is RizzAI really free? What's the catch?",
        a: "The free tier is genuinely free forever — unlimited replies, all couple games, basic looksmaxing, and 10+ tools. Pro ($4.99/mo) adds premium styles, unlimited scans, voice analyzer, and no ads. No trials, no auto-renew surprises.",
      },
      {
        q: "Which dating apps does this work with?",
        a: "All of them. Tinder, Hinge, Bumble, OkCupid, Coffee Meets Bagel, Grindr, HER, Feeld — if you can screenshot or copy text from it, RizzAI works with it.",
      },
    ],
  },
  {
    category: "Privacy & Safety",
    icon: Shield,
    questions: [
      {
        q: "Do you store my chats, photos, or personal data?",
        a: "Absolutely not. Everything runs client-side in your browser. Your screenshots, conversations, selfies, and generated replies never touch our servers. We use local processing and edge functions only.",
      },
      {
        q: "Can anyone see that I'm using RizzAI?",
        a: "No. There's no watermark, no 'sent via RizzAI' signature, no trace. The replies look like you wrote them. Your secret's safe with us.",
      },
      {
        q: "Is my data used to train AI models?",
        a: "Never. We don't collect training data. The models we use are pre-trained and run via privacy-preserving APIs or locally. Your inputs are discarded immediately after generating your result.",
      },
    ],
  },
  {
    category: "Features & Tools",
    icon: Zap,
    questions: [
      {
        q: "How accurate is the Facial Harmony Score?",
        a: "It's based on established facial analysis research (golden ratio, rule of thirds, symmetry indices). It's a helpful guide — not a scientific verdict. Attractiveness is subjective; use it as one data point among many.",
      },
      {
        q: "Can I use Couple Games solo?",
        a: "They're designed for two people, but many users play solo for self-reflection or journaling prompts. The 'Deep Questions' and 'Love Language Test' work great alone.",
      },
      {
        q: "What's the difference between reply styles?",
        a: "Witty = clever wordplay. Smooth = charming confidence. Bold = direct, high-intent. Wholesome = warm & genuine. Pro adds: Flirty, Intellectual, Poetic, Minimalist, Chaos, and Custom.",
      },
      {
        q: "Does the Voice Rizz Analyzer record my voice?",
        a: "Audio is processed in your browser using the Web Audio API. Nothing leaves your device. The analysis runs locally and is discarded after showing results.",
      },
    ],
  },
  {
    category: "Technical & Support",
    icon: Brain,
    questions: [
      {
        q: "Does RizzAI work on mobile?",
        a: "Yes! Fully responsive. The chat assistant, looksmaxing, and couple games all work great on phones. For screenshots, use your phone's native screenshot + upload.",
      },
      {
        q: "What languages are supported?",
        a: "50+ languages including Spanish, French, German, Japanese, Korean, Hindi, Arabic, Portuguese, Russian, Italian, and many more. The AI detects language automatically.",
      },
      {
        q: "Can I suggest a new feature or tool?",
        a: "Please do! We build based on user feedback. Use the feedback button in any tool, or email hello@rizzai.space. Most of our tools started as user requests.",
      },
      {
        q: "Something's not working — what should I do?",
        a: "Try refreshing the page first. If that doesn't help, check our status page or email support@rizzai.space. We typically respond within a few hours.",
      },
    ],
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenIndex((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container-default">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground mb-4">
            Questions? We've got answers.
          </h2>
          <p className="text-body-lg text-foreground-muted leading-relaxed">
            Everything you need to know about RizzAI, privacy, features, and getting the most out of your dating life.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {faqs.map((category, catIndex) => (
            <div key={category.category} className="space-y-4">
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-bg-background-alt)] flex items-center justify-center">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-heading-sm font-extrabold text-foreground">{category.category}</h3>
              </div>

              {/* Questions */}
              <div className="space-y-3" role="list">
                {category.questions.map((faq, qIndex) => {
                  const id = `${catIndex}-${qIndex}`;
                  const isOpen = openIndex === id;

                  return (
                    <Card
                      key={id}
                      variant="outline"
                      padding="none"
                      className="overflow-hidden group"
                      role="listitem"
                    >
                      <button
                        onClick={() => toggleFAQ(id)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        aria-expanded={isOpen}
                        aria-controls={`faq-content-${id}`}
                      >
                        <span className="text-body-md font-semibold text-foreground pr-4">{faq.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-foreground-muted flex-shrink-0 transition-transform duration-fast ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id={`faq-content-${id}`}
                        role="region"
                        aria-labelledby={`faq-${id}`}
                        className={`overflow-hidden transition-all duration-300 ease-spring ${
                          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-6 pb-6 border-t border-border bg-background/50">
                          <p className="text-body-md text-foreground-muted leading-relaxed">{faq.a}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions? */}
        <div className="text-center mt-16">
          <Card variant="elevated" padding="xl" className="max-w-xl mx-auto">
            <div className="flex flex-col items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-heading-md font-extrabold text-foreground">Didn't find your answer?</h3>
              <p className="text-body-md text-foreground-muted text-center">
                We're a small team but we read every email. Hit us up — we usually reply within a few hours.
              </p>
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />} asChild>
                <Link href="mailto:hello@rizzai.space">Email Us →</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}