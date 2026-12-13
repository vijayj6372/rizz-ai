import type { Metadata } from "next";
import {
  buildAbsoluteLocalizedUrl,
  buildBreadcrumbJsonLd,
  buildLocalizedRouteMetadata,
  getRequestLocale,
  serializeJsonLd,
} from "@/lib/seo";
import { getMessages } from "@/locales";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("roastMySelfie", "/roast-my-selfie", {
    keywords: [
      "roast my selfie",
      "roast me ai",
      "funny ai roasts",
      "ai photo roast",
    ],
  });
}

export default async function RoastMySelfieLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.roastMySelfie;

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: messages.roastMySelfie.title,
    url: buildAbsoluteLocalizedUrl("/roast-my-selfie", locale),
    applicationCategory: "EntertainmentApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    inLanguage: locale,
    description: seoEntry.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd(
    [
      { name: messages.common.home, path: "/" },
      { name: messages.nav.roastMySelfie, path: "/roast-my-selfie" },
    ],
    locale
  );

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
