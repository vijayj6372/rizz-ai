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
  return buildLocalizedRouteMetadata("rateMyCrush", "/rate-my-crush", {
    keywords: [
      "rate my crush",
      "ai crush rater",
      "photo attractiveness test",
      "rizz score",
    ],
  });
}

export default async function RateMyCrushLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.rateMyCrush;

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: messages.rateMyCrush.title,
    url: buildAbsoluteLocalizedUrl("/rate-my-crush", locale),
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    inLanguage: locale,
    description: seoEntry.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd(
    [
      { name: messages.common.home, path: "/" },
      { name: messages.nav.rateMyCrush, path: "/rate-my-crush" },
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
