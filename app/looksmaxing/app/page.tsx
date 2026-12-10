import type { Metadata } from "next";
import { LooksmaxStudio } from "@/components/looksmaxing/LooksmaxStudio";

export const metadata: Metadata = {
  title: "Face Scan Studio — Looksmaxing AI | Rizz AI",
  description: "Upload a front-facing photo or capture via webcam to view your free facial analysis scorecard.",
  alternates: {
    canonical: "https://www.rizzai.space/looksmaxing/app",
  },
};

export default function LooksmaxingAppPage() {
  return <LooksmaxStudio />;
}
