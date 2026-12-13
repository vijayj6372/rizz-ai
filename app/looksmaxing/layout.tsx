import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { buildLocalizedRouteMetadata } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lm-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-lm-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("looksmaxing", "/looksmaxing", {
    keywords: [
      "free looksmaxing ai",
      "free face analyzer",
      "looksmaxing calculator",
      "ai face rating",
      "facial symmetry test",
      "glow up tips",
    ],
    ogImage: {
      url: "/images/rizz-looksmax-hero.png",
      width: 1024,
      height: 1024,
      alt: "Rizz AI Looksmaxing Face Analyzer",
    },
    preserveTitleTemplate: true,
  });
}

export default function LooksmaxingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
      style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif" }}
    >
      {children}
    </div>
  );
}
