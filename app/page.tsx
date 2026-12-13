import type { Metadata } from "next";
import { HomePageClient } from "@/components/landing/HomePageClient";
import {
  SITE_NAME,
  buildAbsoluteLocalizedUrl,
  buildLocalizedRouteMetadata,
  getRequestLocale,
  serializeJsonLd,
} from "@/lib/seo";
import { getMessages } from "@/locales";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("home", "/", {
    absoluteTitle: true,
    omitDefaultOgImages: true,
  });
}

export default async function HomePage() {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const homeSeo = messages.seo.routes.home;
  const pageUrl = buildAbsoluteLocalizedUrl("/", locale);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${SITE_NAME} — ${homeSeo.title}`,
    operatingSystem: "Web, iOS, Android",
    applicationCategory: "LifestyleApplication",
    isAccessibleForFree: true,
    inLanguage: locale,
    url: pageUrl,
    description: homeSeo.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: homeSeo.title,
    inLanguage: locale,
    isPartOf: { "@id": "https://www.rizzai.space/#website" },
    about: { "@id": "https://www.rizzai.space/#organization" },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["main h1", "main p"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageSchema) }}
      />
      <HomePageClient />
    </>
  );
}
