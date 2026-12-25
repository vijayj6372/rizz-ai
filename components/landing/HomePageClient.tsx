"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { SocialProofSection } from "@/components/landing/SocialProofSection";
import { AssessmentQuizWidget } from "@/components/landing/AssessmentQuizWidget";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { FaqAccordionSection } from "@/components/FaqAccordionSection";
import { FinalCTASection } from "@/components/FinalCTASection";
import { FooterSection } from "@/components/landing/FooterSection";
import { SettingsSheet } from "@/components/SettingsSheet";
import OnboardingFlow from "@/components/OnboardingFlow";

export function HomePageClient() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("onboarding") === "true") {
        setShowOnboarding(true);
      }
    } catch {}
  }, []);

  if (showOnboarding) {
    return <OnboardingFlow onComplete={() => setShowOnboarding(false)} />;
  }

  return (
    <>
      <div className="min-h-screen plug-gradient-bg text-foreground flex flex-col">
        <Navbar onOpenSettings={() => setSheetOpen(true)} />

        <main className="flex-1 w-full">
          <HeroSection />
          <SocialProofSection />
          <section className="py-16 lg:py-24 bg-[linear-gradient(180deg,#EEF3FF_0%,#F8FAFF_55%,#FFFFFF_100%)] border-b border-[#D5DFF8]">
            <div className="container-default">
              <div className="max-w-3xl mx-auto">
                <AssessmentQuizWidget />
              </div>
            </div>
          </section>
          <HowItWorksSection />
          <FaqAccordionSection />
          <FinalCTASection />
        </main>

        <FooterSection />
      </div>

      <SettingsSheet isOpen={sheetOpen} onCloseAction={() => setSheetOpen(false)} />
    </>
  );
}
