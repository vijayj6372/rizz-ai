import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "Rate My Crush & Flirting Advice";
const description =
  "Upload a photo or share your crush's vibe for playful AI attraction scoring, personalized icebreakers, and flirting tips for dating apps.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/rate-my-crush",
  keywords: [
    "rate my crush",
    "rate my bf",
    "rate my gf",
    "ai wingman app",
    "free dating assistant",
    "rizz reply app",
  ],
  ogTitle: "Rate My Crush & AI Flirting Advice | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rate My Crush AI Analyzer",
  url: `${SITE_URL}/rate-my-crush`,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Rate My Crush", path: "/rate-my-crush" },
]);

export default function RateMyCrushLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
