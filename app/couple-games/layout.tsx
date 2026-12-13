import type { Metadata } from "next";
import { buildLocalizedRouteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("coupleGames", "/couple-games", {
    keywords: [
      "couple games",
      "online games for couples",
      "couple game questions",
      "would you rather for couples",
      "truth or dare for couples",
      "relationship card games",
    ],
    preserveTitleTemplate: true,
  });
}

export default function CoupleGamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
