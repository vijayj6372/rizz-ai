import type { Metadata } from "next";
import { LooksmaxOnboarding } from "@/components/looksmaxing/LooksmaxOnboarding";

export const metadata: Metadata = {
  title: "Onboarding — Looksmaxing AI | Rizz AI",
  description: "Set your profile preferences and start your free browser-based facial analysis.",
  alternates: {
    canonical: "https://www.rizzai.space/looksmaxing/onboarding",
  },
};

export default function LooksmaxingOnboardingPage() {
  return <LooksmaxOnboarding />;
}
