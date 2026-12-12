import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "All Free AI Dating Tools & Games";
const description =
  "Explore every free Rizz AI tool in one place — AI Wingman, pickup lines, looksmaxing analyzer, love calculators, and 93 couple games.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/fun-features",
  keywords: [
    "rizz ai tools",
    "free dating tools",
    "couple games hub",
    "ai wingman tools",
    "looksmaxing tools",
  ],
  ogTitle: "All Free AI Dating Tools & Couple Games | Rizz AI",
});

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Rizz AI Dating & Entertainment Hub",
  url: `${SITE_URL}/fun-features`,
  description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "All Features", path: "/fun-features" },
]);

export default function FunFeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
