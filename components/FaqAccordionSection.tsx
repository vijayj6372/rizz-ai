"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { playClickSound } from "@/lib/sound";

interface FAQItem {
  id: string;
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    q: "What is Rizz AI and how does it work?",
    a: "Rizz AI (rizzai.space) is a free AI dating assistant and wingman designed to generate witty conversation replies from chat screenshots, create charming pickup lines, evaluate facial geometry on the PSL scale, and provide fun relationship compatibility tests.",
  },
  {
    id: "faq-2",
    q: "Is Rizz AI 100% free to use online without download?",
    a: "Yes! Rizz AI is completely free to use online on both mobile and desktop browsers. There are no mandatory downloads, paywalls, credit card requirements, or subscription lock-ins.",
  },
  {
    id: "faq-3",
    q: "How does the AI Dating Chatbot help with Tinder, Hinge, and Bumble?",
    a: "Our screenshot analyzer and AI wingman scans your match's text, bio cues, and conversational tone. Within seconds, it suggests smooth openers, funny banter, or flirty comebacks customized to your chosen intensity (smooth, playful, or bold).",
  },
  {
    id: "faq-4",
    q: "What is Looksmaxing AI and PSL Scale Face Rating?",
    a: "Looksmaxing AI analyzes facial geometry to assess facial thirds symmetry, canthal tilt, jawline definition, and overall aesthetic balance on the PSL scale. It provides personalized, actionable grooming and styling tips to help you maximize your natural attractiveness.",
  },
  {
    id: "faq-5",
    q: "Can I use Rizz AI from my Instagram bio link?",
    a: "Yes. Rizz AI works directly in your mobile browser, so you can open it from an Instagram bio link or other social profile and use every tool without installing anything.",
  },
  {
    id: "faq-6",
    q: "What is RIZZ AI and how does it revolutionize AI dating?",
    a: "RIZZ AI combines conversation coaching, pickup-line generation, looksmaxing insights, and compatibility tools in one private, easy-to-use dating assistant.",
  },
  {
    id: "faq-7",
    q: "How does RIZZ AI differ from other AI chatbots in the realm of AI dating?",
    a: "RIZZ AI is purpose-built for dating conversations. It understands dating-app context, playful banter, flirting, and social cues rather than relying on generic chatbot responses.",
  },
  {
    id: "faq-8",
    q: "Can RIZZ AI help improve my dating profile and online presence?",
    a: "Yes. RIZZ AI can help you refine your bio, choose stronger conversation starters, improve your photos, and present your personality more clearly across dating apps.",
  },
  {
    id: "faq-9",
    q: "How does RIZZ AI ensure privacy and security in the context of AI dating?",
    a: "Privacy is a core part of RIZZ AI. We minimize data collection and encourage users to avoid sharing sensitive personal information, while using secure processing to protect your sessions.",
  },
];

export function FaqAccordionSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    playClickSound();
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1080px] rounded-[26px] bg-[#eff4ff] px-5 py-7 shadow-[0_18px_45px_rgba(86,111,170,0.12)] sm:px-8 sm:py-8 lg:px-8 lg:py-8">
          <h2 className="mb-5 text-[26px] leading-tight font-black tracking-[-0.025em] text-[#29255f] sm:text-[28px]">
            Frequently Asked Questions
          </h2>

          <div className="flex flex-col gap-3">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[13px] border transition-colors duration-200 ${
                  isOpen
                    ? "border-[#f3b4c2] bg-[#fff0f3]"
                    : "border-[#e8edf7] bg-white"
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="flex w-full min-h-[54px] items-center justify-between gap-4 px-4 py-3 text-left bg-transparent border-none cursor-pointer sm:px-5"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                >
                  <span className="text-[15px] leading-snug font-black text-[#29255f] sm:text-[16px]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-[#ff6b7c] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    className="px-4 pb-4 animate-in fade-in slide-in-from-top-1 duration-150 sm:px-5"
                  >
                    <p className="m-0 text-[13px] leading-relaxed text-[#68647a] sm:text-[14px]">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
