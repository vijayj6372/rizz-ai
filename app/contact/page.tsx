"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";
import { Mail, MessageSquare, Send, CheckCircle2, Heart, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { language } = useLanguage();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
  };

  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel="Home"
      narrow
      title="Contact & Support"
      subtitle="Have questions, feature requests, or partnership inquiries?"
    >
      <div className="flex flex-col gap-8 pb-12">
        <div className="bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-10 shadow-xs">
          {submitted ? (
            <div className="text-center py-8 flex flex-col items-center gap-4 animate-in fade-in duration-200">
              <div className="w-14 h-14 rounded-full bg-[#EBF8F2] text-[#2E9B71] flex items-center justify-center">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-xl font-bold text-[var(--foreground)] m-0">Message Received!</h2>
              <p className="text-[14px] text-[var(--muted)] max-w-sm mx-auto m-0 leading-relaxed">
                Thank you for reaching out. We read all community feedback and feature suggestions.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                }}
                className="mt-2 text-[13px] font-bold text-[#FF5B72] hover:underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-bold text-[var(--foreground)] flex items-center gap-1.5">
                  <Mail size={15} className="text-[#FF5B72]" />
                  <span>Your Email (Optional)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[#FF5B72] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-bold text-[var(--foreground)] flex items-center gap-1.5">
                  <MessageSquare size={15} className="text-[#FF5B72]" />
                  <span>Your Message or Request</span>
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what tool you'd like to see added, or report any issue..."
                  className="w-full bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[#FF5B72] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#FF5B72] hover:bg-[#F04860] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <Send size={16} />
                <span>Submit Feedback</span>
              </button>
            </form>
          )}
        </div>

        {/* Direct Email Card */}
        <div className="bg-[var(--background)] rounded-2xl p-6 border border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-[14px] font-bold text-[var(--foreground)] m-0">Direct Developer Inquiries</h4>
            <p className="text-[12.5px] text-[var(--muted)] m-0 mt-0.5">Reach out directly via email for partnership opportunities.</p>
          </div>
          <a
            href="mailto:vijayj6372@gmail.com"
            className="px-4 py-2 rounded-xl bg-white border border-[var(--border)] hover:border-[#FF5B72] text-[13px] font-bold text-[var(--foreground)] text-decoration-none shadow-xs"
          >
            vijayj6372@gmail.com
          </a>
        </div>
      </div>
    </PageLayout>
  );
}
