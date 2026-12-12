import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "FunFire — Couple Games & Questions",
  description:
    "Try FireFun for playful couple games, conversation starters, marriage odds, and fun relationship challenges on Rizz AI.",
  path: "/firefun",
  noIndex: true,
});

export default function FunFireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
