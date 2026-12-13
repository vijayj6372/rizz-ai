"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Loading() {
  const { messages } = useLanguage();

  return (
    <div
      className="min-h-screen w-full bg-zinc-50 text-zinc-900 px-4 sm:px-6 pt-28 pb-16"
      aria-busy="true"
      aria-label={messages.common.loadingPage}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="space-y-3 max-w-2xl">
          <div className="h-4 w-32 rounded-md bg-zinc-200 animate-pulse" />
          <div className="h-10 w-3/4 rounded-lg bg-zinc-200 animate-pulse" />
          <div className="h-5 w-2/3 rounded-md bg-zinc-200 animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-4"
            >
              <div className="h-5 w-1/2 rounded-md bg-zinc-200 animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 w-full rounded bg-zinc-100 animate-pulse" />
                <div className="h-4 w-5/6 rounded bg-zinc-100 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
