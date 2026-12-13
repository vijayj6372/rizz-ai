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
  return buildLocalizedRouteMetadata("funFeatures", "/fun-features", {
    keywords: ["rizz ai tools", "free dating ai", "couple games", "looksmaxing"],
  });
}

export default async function FunFeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.funFeatures;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: messages.funFeatures.title,
    url: buildAbsoluteLocalizedUrl("/fun-features", locale),
    inLanguage: locale,
    description: seoEntry.description,
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd(
    [
      { name: messages.common.home, path: "/" },
      { name: messages.footer.allFeaturesHub, path: "/fun-features" },
    ],
    locale
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
