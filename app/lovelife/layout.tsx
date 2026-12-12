import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "LoveLife Marriage & Compatibility Test";
const description =
  "Test your relationship compatibility with our free LoveLife Calculator! Explore marriage date forecasts, family predictions, and couple chemistry.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/lovelife",
  keywords: [
    "love life calculator",
    "marriage prediction",
    "children prediction",
    "couple compatibility test",
    "relationship compatibility",
    "love percentage",
  ],
  ogTitle: "LoveLife Calculator — Marriage & Compatibility Test | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "LoveLife Compatibility Calculator",
  url: `${SITE_URL}/lovelife`,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "LoveLife Calculator", path: "/lovelife" },
]);

export default function LoveLifeLayout({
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
