import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "AI Roast My Selfie & Ex Generator";
const description =
  "Upload a selfie for instant, hilarious, or savage AI roasts and glow-up banter. Choose your roast intensity — 100% free with no sign-up.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/roast-my-selfie",
  keywords: [
    "roast my selfie",
    "roast my ex",
    "roast me",
    "funny AI roasts",
    "ai photo roast",
  ],
  ogTitle: "AI Roast My Selfie & Roast My Ex | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AI Roast My Selfie Generator",
  url: `${SITE_URL}/roast-my-selfie`,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Roast My Selfie", path: "/roast-my-selfie" },
]);

export default function RoastMySelfieLayout({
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
