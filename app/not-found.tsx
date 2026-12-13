"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Home, MessageSquare, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  const { messages, localizeHref } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col plug-gradient-bg text-[var(--foreground)] antialiased">
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-28 pb-16 px-4">
        <div className="max-w-md w-full text-center bg-white border border-zinc-200 p-8 sm:p-10 rounded-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#F66668] text-[12px] font-extrabold uppercase tracking-wider mb-4 border border-zinc-200">
            <Cpu size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>{messages.pages.notFound.badge}</span>
          </div>

          <h1 className="text-6xl sm:text-7xl plug-wordmark tracking-tight my-2">
            404
          </h1>

          <h2 className="text-2xl font-extrabold text-[var(--foreground)] tracking-tight mb-2">
            {messages.pages.notFound.headline}
          </h2>

          <p className="text-[14px] text-[var(--muted)] leading-relaxed mb-8">
            {messages.pages.notFound.desc}
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href={localizeHref("/")}
              className="w-full py-3.5 px-6 rounded-full bg-[#F66668] hover:bg-[#EE5255] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(246,102,104,0.35)] transition-all text-decoration-none"
            >
              <Home size={17} />
              <span>{messages.pages.notFound.backHome}</span>
            </Link>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href={localizeHref("/upload-screenshot")}
                className="py-2.5 px-3 rounded-full bg-[#EEF3FF] hover:bg-[#DFE8FF] border border-[#D5DFF8] text-[var(--foreground)] font-bold text-[13px] flex items-center justify-center gap-1.5 transition-colors text-decoration-none"
              >
                <MessageSquare size={14} className="text-[#F66668]" />
                <span>{messages.pages.notFound.aiWingman}</span>
              </Link>

              <Link
                href={localizeHref("/fun-features")}
                className="py-2.5 px-3 rounded-full bg-[#EEF3FF] hover:bg-[#DFE8FF] border border-[#D5DFF8] text-[var(--foreground)] font-bold text-[13px] flex items-center justify-center gap-1.5 transition-colors text-decoration-none"
              >
                <Compass size={14} className="text-[#9B95F5]" />
                <span>{messages.pages.notFound.allTools}</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
