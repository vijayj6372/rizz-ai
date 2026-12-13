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
  return buildLocalizedRouteMetadata("about", "/about");
}

export default async function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.about;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: messages.pages.about.title,
    url: buildAbsoluteLocalizedUrl("/about", locale),
    inLanguage: locale,
    description: seoEntry.description,
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd(
    [
      { name: messages.common.home, path: "/" },
      { name: messages.footer.aboutRizzAi, path: "/about" },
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
