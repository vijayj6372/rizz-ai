import { CoupleGamesClient } from "./CoupleGamesClient";
import { coupleGames } from "@/data/coupleGamesData";
import { SITE_URL, buildBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo";

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Free Couple Games to Play Online",
  url: `${SITE_URL}/couple-games`,
  description: `Play ${coupleGames.length} free online couple games with interactive questions, icebreakers, and quizzes.`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Couple Games", path: "/couple-games" },
]);

export default function CoupleGamesPage() {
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
