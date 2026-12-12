import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "FireFun Dating Questions & Games";
const description =
  "Play FireFun for free dating questions, marriage odds, soulmate probability, and interactive relationship challenges with zero sign-up.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/firefun",
  keywords: [
    "firefun",
    "dating questions game",
    "marriage odds calculator",
    "who falls first quiz",
    "couple chemistry test",
  ],
  ogTitle: "FireFun — Dating Questions & Chemistry Games | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "FireFun AI Relationship Analyzer",
  url: `${SITE_URL}/firefun`,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "FireFun", path: "/firefun" },
]);

export default function FireFunLayout({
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
