import type { Metadata } from "next";
import { LooksmaxStudio } from "@/components/looksmaxing/LooksmaxStudio";
import { buildLocalizedRouteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("looksmaxingApp", "/looksmaxing/app", {
    ogImage: {
      url: "/images/rizz-looksmax-hero.png",
      width: 1024,
      height: 1024,
      alt: "Rizz AI Face Scan Studio",
    },
  });
}

export default function LooksmaxingAppPage() {
  return <LooksmaxStudio />;
}
