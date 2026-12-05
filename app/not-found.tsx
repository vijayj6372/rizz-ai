"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Home, MessageSquare, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col plug-gradient-bg text-[var(--foreground)] antialiased">
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-28 pb-16 px-4">
        <div className="max-w-md w-full text-center bg-white/95 border border-[#D5DFF8] p-8 sm:p-10 rounded-3xl shadow-[0_14px_40px_rgba(91,114,196,0.18)]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF0F1] text-[#F66668] text-[12px] font-extrabold uppercase tracking-wider mb-4 border border-[#FFD6D7]">
            <Sparkles size={14} />
            <span>Error 404 · Page Not Found</span>
          </div>

          <h1 className="text-6xl sm:text-7xl plug-wordmark tracking-tight my-2">
            404
          </h1>

          <h2 className="text-2xl font-extrabold text-[var(--foreground)] tracking-tight mb-2">
            Looks like this page lost its Rizz!
          </h2>

          <p className="text-[14px] text-[var(--muted)] leading-relaxed mb-8">
            The page you are looking for may have been moved, renamed, or never existed. Let&apos;s get you back into the game.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="w-full py-3.5 px-6 rounded-full bg-[#F66668] hover:bg-[#EE5255] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(246,102,104,0.35)] transition-all text-decoration-none"
            >
              <Home size={17} />
              <span>Back to Home</span>
            </Link>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/upload-screenshot"
                className="py-2.5 px-3 rounded-full bg-[#EEF3FF] hover:bg-[#DFE8FF] border border-[#D5DFF8] text-[var(--foreground)] font-bold text-[13px] flex items-center justify-center gap-1.5 transition-colors text-decoration-none"
              >
                <MessageSquare size={14} className="text-[#F66668]" />
                <span>AI Wingman</span>
              </Link>

              <Link
                href="/fun-features"
                className="py-2.5 px-3 rounded-full bg-[#EEF3FF] hover:bg-[#DFE8FF] border border-[#D5DFF8] text-[var(--foreground)] font-bold text-[13px] flex items-center justify-center gap-1.5 transition-colors text-decoration-none"
              >
                <Compass size={14} className="text-[#9B95F5]" />
                <span>All Tools</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
