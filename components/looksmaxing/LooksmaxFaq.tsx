"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function LooksmaxFaq() {
  const { messages } = useLanguage();
  const lm = messages.looksmaxing;
  const faqs = lm.faqs;
  const [openId, setOpenId] = useState<string>(faqs[0]?.id ?? "");

  return (
    <section id="faq" className="mt-20 scroll-mt-28" aria-labelledby="faq-heading">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="faq-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
          style={{ fontFamily: "var(--font-lm-serif), Georgia, serif" }}
        >
          {lm.faqHeading}
        </h2>
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
          {lm.faqBadge}
        </span>
      </div>

      <div className="mt-5 divide-y divide-zinc-800 overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114]">
        {faqs.map((item) => {
          const open = openId === item.id;
          return (
            <div key={item.id}>
              <h3>
                <button
                  type="button"
                  className="flex min-h-12 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-zinc-100 transition-colors hover:bg-zinc-900/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                  aria-expanded={open}
                  aria-controls={`${item.id}-panel`}
                  id={`${item.id}-button`}
                  onClick={() => setOpenId(open ? "" : item.id)}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 text-zinc-400 transition-transform duration-200 ${open ? "rotate-180 text-zinc-100" : ""}`}
                  />
                </button>
              </h3>
              <div
                id={`${item.id}-panel`}
                role="region"
                aria-labelledby={`${item.id}-button`}
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-6 text-zinc-400">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
