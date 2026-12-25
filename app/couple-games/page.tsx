import { CoupleGamesClient } from "./CoupleGamesClient";
import { coupleGames } from "@/data/coupleGamesData";
import {
  SITE_URL,
  buildAbsoluteLocalizedUrl,
  buildBreadcrumbJsonLd,
  getRequestLocale,
  serializeJsonLd,
} from "@/lib/seo";
import { getMessages } from "@/locales";

export default async function CoupleGamesPage() {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const seoEntry = messages.seo.routes.coupleGames;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seoEntry.title.replace(/\s*\|\s*Rizz\s*AI\s*$/i, "").trim(),
    url: buildAbsoluteLocalizedUrl("/couple-games", locale),
    inLanguage: locale,
    description:
      seoEntry.description ||
      `Play ${coupleGames.length} free online couple games with interactive questions, icebreakers, and quizzes.`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd(
    [
      { name: messages.common.home, path: "/" },
      { name: messages.nav.coupleGames, path: "/couple-games" },
    ],
    locale
  );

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
      <CoupleGamesClient />
    </>
  );
}
