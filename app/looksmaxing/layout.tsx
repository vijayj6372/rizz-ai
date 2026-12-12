import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { buildPageMetadata } from "@/lib/seo";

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

export const metadata = buildPageMetadata({
  title: "Free Looksmaxing AI Face Analyzer",
  description:
    "Get a free face score, feature notes, and practical looksmaxing tips. No account or paywall — your photo is processed locally in your browser.",
  path: "/looksmaxing",
  keywords: [
    "free looksmaxing ai",
    "free face analyzer",
    "looksmaxing calculator",
    "ai face rating",
    "facial symmetry test",
    "face attractiveness test",
    "how to looksmax",
    "glow up tips",
    "psl scale",
  ],
  ogTitle: "Free Looksmaxing AI Face Analyzer | Rizz AI",
  ogImage: {
    url: "/images/rizz-looksmax-hero.png",
    width: 1024,
    height: 1024,
    alt: "Rizz AI looksmaxing face analyzer",
  },
  preserveTitleTemplate: true,
});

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
