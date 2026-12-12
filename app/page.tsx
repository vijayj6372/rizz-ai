import type { Metadata } from "next";
import { HomePageClient } from "@/components/landing/HomePageClient";
import { SITE_NAME, SITE_URL, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Rizz AI — AI Dating Wingman, Pickup Lines & Couple Games",
  description:
    "Generate smooth pickup lines, get chat screenshot replies, and play 93 free couple games with Rizz AI — private, instant, and no sign-up required.",
  path: "/",
  absoluteTitle: true,
  omitDefaultOgImages: true,
});

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: `${SITE_NAME} — Free AI Dating Assistant & Wingman`,
  operatingSystem: "Web, iOS, Android",
  applicationCategory: "LifestyleApplication",
  isAccessibleForFree: true,
  url: SITE_URL,
  description:
    "Free browser-based AI dating wingman, pickup line generator, looksmaxing guide, and 93 interactive couple games.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: "Rizz AI — AI Dating Wingman, Pickup Lines & Couple Games",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["main h1", "main p"],
  },
};

export default function HomePage() {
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
