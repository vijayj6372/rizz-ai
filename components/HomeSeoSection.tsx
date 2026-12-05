"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  MessageSquare,
  Flame,
  Zap,
  ChevronDown,
  ShieldCheck,
  Smartphone,
  Star,
  Compass,
  Heart,
  Lock,
  ArrowRight,
  HelpCircle
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface FAQItem {
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: "What is Rizz AI and how does this AI Dating App work?",
    a: "Rizz AI is a free AI dating assistant with pickup-line suggestions, conversation support, looksmaxing ratings, and compatibility tools such as the Love Test and FireFun.",
  },
  {
    q: "Is the Rizz App 100% free online without download?",
    a: "Yes! Rizz AI is a 100% free rizz app online that works directly in any web browser on your phone or desktop. There are no subscriptions, paywalls, or app store downloads required to start generating irresistible rizz lines or analyzing conversations.",
  },
  {
    q: "How does the AI Dating Chatbot help with Tinder, Hinge, and Bumble?",
    a: "Our AI dating chatbot and screenshot analyzer analyzes your match's bio, photos, and conversation history. In seconds, it suggests flirty openers, hilarious comebacks, or romantic responses tailored to your chosen tone (smooth, bold, witty, or spicy).",
  },
  {
    q: "What is Looksmaxing AI and PSL Scale Face Rating?",
    a: "Looksmaxing AI uses facial geometry analysis to calculate facial symmetry, canthal tilt, jawline definition, and overall aesthetic harmony on the PSL scale. It provides personalized, actionable grooming and style tips to help you maximize your attractiveness.",
  },
  {
    q: "Can I use Rizz AI from my Instagram bio link?",
    a: "Absolutely! Rizz AI is optimized for all mobile browsers and social media in-app browsers like Instagram, TikTok, and Facebook. You can easily click links, generate lines, take selfies, and upload screenshots on the go.",
  },
  {
    q: "What is RIZZ AI and how does it revolutionize AI dating?",
    a: "RIZZ AI is a cutting-edge artificial intelligence platform specifically designed for enhancing dating experiences. By leveraging advanced language models similar to ChatGPT, RIZZ AI revolutionizes AI dating by providing personalized conversation starters, flirting tips, and relationship advice. This innovative tool helps users navigate the complex world of modern dating with confidence and charm.",
  },
  {
    q: "How does RIZZ AI differ from other AI chatbots in the realm of AI dating?",
    a: "RIZZ AI sets itself apart in the AI dating landscape by offering a unique blend of natural language processing and emotional intelligence. Unlike generic chatbots, RIZZ AI is specifically trained on dating scenarios, allowing it to understand nuanced social cues and provide context-appropriate responses. This specialized focus makes RIZZ AI powered by advanced AI an invaluable asset for those looking to improve their dating skills and build meaningful connections.",
  },
  {
    q: "Can RIZZ AI help improve my dating profile and online presence?",
    a: "Absolutely! RIZZ AI is equipped with advanced algorithms that analyze successful dating profiles and online interactions. By utilizing RIZZ AI, you can receive tailored suggestions to optimize your dating profile, select the most appealing photos, and craft engaging bios. The AI dating assistant can also provide real-time feedback on your online conversations, helping you maintain interesting and flirtatious exchanges that are more likely to lead to successful matches.",
  },
  {
    q: "How does RIZZ AI ensure privacy and security in the context of AI dating?",
    a: "Privacy and security are paramount in RIZZ AI's design. The platform employs end-to-end encryption for all communications and does not store personal conversation data permanently. RIZZ AI operates on a privacy-first principle, ensuring that your dating conversations and personal information remain confidential. The AI dating assistant processes information locally when possible and adheres to strict data protection protocols, giving users peace of mind while improving their dating skills.",
  },
];

export function HomeSeoSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { language } = useLanguage();

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section aria-label="Rizz AI Deep Dive & FAQ" className="w-full flex flex-col gap-10">
      {/* ── Why Rizz AI Card ── */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[var(--border)] shadow-[0_4px_24px_rgba(25,24,29,0.04)]">
        <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0F2] text-[#FF5B72] text-[12px] font-bold uppercase tracking-wider mb-4 border border-[#FFE0E5]">
              <Sparkles size={14} />
              <span>Built for Confidence</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mb-4">
              Why We Need a Dedicated AI Dating Assistant
            </h2>

            <p className="text-[15px] text-[var(--foreground-secondary)] leading-relaxed mb-6">
              Modern dating moves at lightspeed. Whether you're navigating Tinder, Hinge, Bumble, or Instagram DMs, the opening impression determines whether you get a response or get left on read. RizzAI gives you context-tailored charm that sounds genuinely like you — just dialed up to your best self.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[var(--background)] border border-[var(--border)]">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#FF5B72] shadow-sm mb-2">
                  <Sparkles size={18} />
                </div>
                <h3 className="text-[14px] font-bold text-[var(--foreground)] mb-1">
                  Effortless Impression
                </h3>
                <p className="text-[12.5px] text-[var(--muted)] leading-relaxed m-0">
                  Trained on proven conversation dynamics to break deadlocks and ignite genuine banter.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--background)] border border-[var(--border)]">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#2E9B71] shadow-sm mb-2">
                  <Lock size={18} />
                </div>
                <h3 className="text-[14px] font-bold text-[var(--foreground)] mb-1">
                  Total Privacy
                </h3>
                <p className="text-[12.5px] text-[var(--muted)] leading-relaxed m-0">
                  Zero permanent screenshot logging or data selling. Everything runs locally in memory.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[380px] shrink-0">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[var(--border)] bg-[#FAF9F7]">
              <Image
                src="/images/Couple1.png"
                alt="Couple enjoying authentic conversation powered by Rizz AI wingman"
                width={400}
                height={300}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-[13px] font-bold">
                  Spark real connections with genuine confidence
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Interactive FAQ Accordion ── */}
      <div id="faq" className="bg-white rounded-3xl p-6 sm:p-10 border border-[var(--border)] shadow-[0_4px_24px_rgba(25,24,29,0.04)]">
        <div className="text-center max-w-[640px] mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F7] text-[var(--foreground)] text-[12px] font-bold uppercase tracking-wider mb-2 border border-[var(--border)]">
            <HelpCircle size={14} className="text-[#FF5B72]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[14px] text-[var(--muted)] mt-2">
            Everything you need to know about RizzAI tools, privacy, and algorithms.
          </p>
        </div>

        <div className="max-w-[800px] mx-auto flex flex-col gap-3">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-[#FAF9F7] border-[#FF5B72]/30 shadow-sm"
                    : "bg-white border-[var(--border)] hover:border-gray-300"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer transition-colors"
                  aria-expanded={isOpen}
                  id={`faq-btn-${index}`}
                >
                  <h3 className="text-[15px] font-bold text-[var(--foreground)] pr-4 m-0">
                    {faq.q}
                  </h3>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "bg-[#FF5B72] text-white rotate-180"
                        : "bg-[var(--background)] text-[var(--muted)]"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-[14px] text-[var(--foreground-secondary)] leading-relaxed border-t border-[var(--border)]/60 animate-in fade-in duration-200">
                    <p className="m-0">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
