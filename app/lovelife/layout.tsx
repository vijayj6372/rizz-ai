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
  return buildLocalizedRouteMetadata("lovelife", "/lovelife", {
    keywords: ["lovelife calculator", "love marriage predictor", "name compatibility"],
  });
}

export default async function LoveLifeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.lovelife;

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: messages.loveLife.heading,
    url: buildAbsoluteLocalizedUrl("/lovelife", locale),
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
      { name: messages.loveLife.headerTitle, path: "/lovelife" },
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
