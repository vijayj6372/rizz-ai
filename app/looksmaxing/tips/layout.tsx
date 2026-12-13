import type { Metadata } from "next";
import {
  SITE_NAME,
  SITE_URL,
  buildAbsoluteLocalizedUrl,
  buildBreadcrumbJsonLd,
  buildLocalizedRouteMetadata,
  getRequestLocale,
  serializeJsonLd,
} from "@/lib/seo";
import { getMessages } from "@/locales";

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedRouteMetadata("looksmaxingTips", "/looksmaxing/tips", {
    keywords: [
      "how to glow up",
      "glow up tips",
      "looksmaxing guide",
      "skincare routine",
      "haircut tips",
    ],
    ogImage: {
      url: "/images/rizz-looksmax-hero.png",
      width: 1024,
      height: 1024,
      alt: "Rizz AI Looksmaxing and Glow-Up Tips Guide",
    },
  });
}

export default async function LooksmaxingTipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.looksmaxingTips;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: seoEntry.title,
    description: seoEntry.description,
    inLanguage: locale,
    url: buildAbsoluteLocalizedUrl("/looksmaxing/tips", locale),
    image: `${SITE_URL}/images/rizz-looksmax-hero.png`,
    datePublished: "2026-11-01",
    dateModified: "2026-12-12",
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd(
    [
      { name: messages.common.home, path: "/" },
      { name: messages.nav.looksmaxing, path: "/looksmaxing" },
      { name: messages.footer.looksmaxingTips, path: "/looksmaxing/tips" },
    ],
    locale
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
