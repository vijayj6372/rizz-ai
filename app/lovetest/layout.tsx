import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "Love Test by Name & Compatibility Quiz";
const description =
  "Take the free love test by name! Calculate love match compatibility, emotional chemistry dimensions, and date ideas in seconds.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/lovetest",
  keywords: [
    "love test name",
    "love match test",
    "name compatibility quiz",
    "love meter",
    "love calculator names",
  ],
  ogTitle: "Love Test by Name & Love Match Calculator | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Love Test by Name Compatibility Calculator",
  url: `${SITE_URL}/lovetest`,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Love Test", path: "/lovetest" },
]);

export default function LoveTestLayout({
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
