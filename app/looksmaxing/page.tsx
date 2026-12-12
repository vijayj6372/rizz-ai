import { PageLayout } from "@/components/PageLayout";
import { LooksmaxPage } from "@/components/looksmaxing/LooksmaxPage";
import { SITE_URL, buildBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo";

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Looksmaxing", path: "/looksmaxing" },
]);

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "RizzAI Looksmaxing",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  url: `${SITE_URL}/looksmaxing`,
  description:
    "Free browser-based face profile with feature notes and practical looksmaxing tips. Photos are not uploaded for scoring.",
};

export default function LooksmaxingRoute() {
  return (
    <PageLayout variant="dark" darkBackground="#0A0A0B" fullWidth>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(appJsonLd) }}
      />
      <LooksmaxPage />
    </PageLayout>
  );
}
