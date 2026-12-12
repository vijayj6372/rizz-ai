import { LooksmaxStudio } from "@/components/looksmaxing/LooksmaxStudio";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Face Scan Studio — Looksmaxing AI",
  description:
    "Upload a front-facing photo or capture via webcam to view your free, browser-private facial analysis scorecard and grooming tips.",
  path: "/looksmaxing/app",
  ogImage: {
    url: "/images/rizz-looksmax-hero.png",
    width: 1024,
    height: 1024,
    alt: "Rizz AI Face Scan Studio",
  },
});

export default function LooksmaxingAppPage() {
  return <LooksmaxStudio />;
}
