import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Free Couple Games & Questions Online",
  description:
    "Play 93 free online couple games with 4,869 questions! Explore icebreakers, Truth or Dare, Would You Rather, and deep conversation cards.",
  path: "/couple-games",
  keywords: [
    "couple games",
    "online games for couples",
    "couple game questions",
    "would you rather for couples",
    "truth or dare for couples",
    "relationship card games",
    "conversation starters for couples",
  ],
  ogTitle: "Free Couple Games & 4,869 Questions Online | Rizz AI",
  preserveTitleTemplate: true,
});

export default function CoupleGamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
