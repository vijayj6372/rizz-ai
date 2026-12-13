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
  return buildLocalizedRouteMetadata("lovetest", "/lovetest", {
    keywords: [
      "love test",
      "love compatibility test",
      "name love calculator",
      "crush compatibility",
      "soulmate test",
    ],
  });
}

export default async function LoveTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.lovetest;

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${messages.loveTest.headlineStart}${messages.loveTest.headlineAccent}`,
    url: buildAbsoluteLocalizedUrl("/lovetest", locale),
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
      { name: messages.nav.loveTest, path: "/lovetest" },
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
