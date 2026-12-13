"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { useLanguage } from "@/context/LanguageContext";

export function FaqAccordionSection() {
  const { messages } = useLanguage();
  const faqItems = messages.home.faq.items;
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    playClickSound();
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1080px] rounded-[26px] bg-[#eff4ff] px-5 py-7 shadow-[0_18px_45px_rgba(86,111,170,0.12)] sm:px-8 sm:py-8 lg:px-8 lg:py-8">
          <h2 className="mb-5 text-[26px] leading-tight font-black tracking-[-0.025em] text-[#29255f] sm:text-[28px]">
            {messages.home.faq.heading}
          </h2>

          <div className="flex flex-col gap-3">
          {faqItems.map((item) => {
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
