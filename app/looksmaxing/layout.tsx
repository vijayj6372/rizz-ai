import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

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

const title = "Free Looksmaxing AI Face Analyzer";
const description =
  "Get a free face score, feature notes, and practical looksmaxing tips. No account and no payment. Your photo is read in the browser and is not uploaded to be scored.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "free looksmaxing ai",
    "free face analyzer",
    "looksmaxing calculator",
    "ai face rating",
    "facial symmetry test",
    "face attractiveness test",
    "facial aesthetics analyzer",
    "looksmaxing",
    "looksmaxing scale",
    "how to looksmax",
    "glow up tips",
    "face rating",
    "psl scale",
  ],
  alternates: {
    canonical: "https://www.rizzai.space/looksmaxing",
  },
  openGraph: {
    title: "Free Looksmaxing AI Face Analyzer | Rizz AI",
    description,
    url: "https://www.rizzai.space/looksmaxing",
    siteName: "Rizz AI",
    type: "website",
    images: [
      {
        url: "/images/rizz-looksmax-hero.png",
        width: 1024,
        height: 1024,
        alt: "Rizz AI looksmaxing face analyzer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Looksmaxing AI Face Analyzer | Rizz AI",
    description,
    images: ["/images/rizz-looksmax-hero.png"],
  },
};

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
