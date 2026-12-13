import type { Metadata } from "next";
import { LooksmaxOnboarding } from "@/components/looksmaxing/LooksmaxOnboarding";
import { buildLocalizedRouteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("looksmaxingOnboarding", "/looksmaxing/onboarding", {
    noIndex: true,
  });
}

export default function LooksmaxingOnboardingPage() {
  return <LooksmaxOnboarding />;
}
