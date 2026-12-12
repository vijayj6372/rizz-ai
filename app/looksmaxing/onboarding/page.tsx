import { LooksmaxOnboarding } from "@/components/looksmaxing/LooksmaxOnboarding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Looksmaxing Setup",
  description:
    "Set your profile preferences and start your free browser-based facial analysis on Rizz AI Looksmaxing.",
  path: "/looksmaxing/onboarding",
  noIndex: true,
});

export default function LooksmaxingOnboardingPage() {
  return <LooksmaxOnboarding />;
}
