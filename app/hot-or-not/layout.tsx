import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "Hot or Not AI Photo Battle & Rater";
const description =
  "Play Hot or Not online! Compare two photos side-by-side with AI ratings across facial symmetry, jawline, and style — free and browser-private.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/hot-or-not",
  keywords: [
    "hot or not",
    "hot or not website",
    "hot or not game",
    "photo battle rater",
    "rate my bf",
    "rate my gf",
    "roast my ex",
  ],
  ogTitle: "Hot or Not AI Photo Battle & Rater | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Hot or Not AI Photo Battle",
  url: `${SITE_URL}/hot-or-not`,
  applicationCategory: "GameApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Hot or Not", path: "/hot-or-not" },
]);

export default function HotOrNotLayout({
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
