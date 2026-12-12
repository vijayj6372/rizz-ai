import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "AI Chat Screenshot Reply Generator";
const description =
  "Upload chat screenshots from Tinder, Hinge, Bumble, or Instagram to get instant Rizz AI replies, clever openers, and dating wingman suggestions.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/upload-screenshot",
  keywords: [
    "Rizz AI screenshot",
    "AI wingman",
    "Tinder reply generator",
    "Hinge reply assistant",
    "Bumble chat replies",
    "dating chat coach",
  ],
  ogTitle: "AI Wingman: Chat Screenshot Reply Generator | Rizz AI",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rizz AI Screenshot Reply Generator",
  url: `${SITE_URL}/upload-screenshot`,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "AI Wingman", path: "/upload-screenshot" },
]);

export default function UploadScreenshotLayout({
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
