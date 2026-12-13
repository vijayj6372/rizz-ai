import type { Metadata } from "next";
import { buildLocalizedRouteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("firefun", "/firefun", {
    noIndex: true,
  });
}

export default function FunFireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
