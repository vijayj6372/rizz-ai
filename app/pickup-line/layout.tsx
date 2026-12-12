import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "Pickup Lines & Rizz Lines Generator";
const description =
  "Generate smooth rizz lines, funny flirting openers, and cute pickup lines for Tinder, Hinge, and Bumble in seconds — free and ready to copy.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/pickup-line",
  keywords: [
    "pick up lines",
    "rizz lines",
    "flirting pick up lines",
    "funny pick up lines",
    "smooth rizz lines",
    "Tinder openers",
    "Hinge pickup lines",
    "rizz generator",
  ],
  ogTitle: "Best Pickup Lines & Rizz Lines Generator | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rizz AI Pickup Line Generator",
  url: `${SITE_URL}/pickup-line`,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Pickup Lines", path: "/pickup-line" },
]);

export default function PickupLineLayout({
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
