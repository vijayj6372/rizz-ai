import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CoupleGamePlayer from "./CoupleGamePlayer";
import { CoupleGameDetails } from "./CoupleGameDetails";
import {
  catalogSlugs,
  coupleGames,
  gameBySlug,
  localizeGameModule,
  type GameModule,
} from "@/data/coupleGamesData";
import { formatMessage } from "@/lib/i18n";
import {
  buildAbsoluteLocalizedUrl,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getRequestLocale,
  serializeJsonLd,
} from "@/lib/seo";
import { getMessages } from "@/locales";

function formatSamplePrompt(
  game: GameModule,
  idx: number,
  truthLabel: string,
  dareLabel: string
): string | null {
  const item = game.questions[idx];
  if (!item) return null;
  if (game.mechanic === "two-choice" && item.optionA && item.optionB) {
    return `${item.optionA} — / — ${item.optionB}`;
  }
  if (game.mechanic === "truth-or-dare" && (item.truth || item.dare)) {
    return item.truth ? `${truthLabel}: ${item.truth}` : `${dareLabel}: ${item.dare}`;
  }
  return item.text || null;
}

export function generateStaticParams() {
  return Array.from(new Set([...coupleGames.map((game) => game.slug), ...catalogSlugs])).map(
    (slug) => ({ slug })
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = gameBySlug(slug);
  if (!game) return {};

  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const localizedGame = localizeGameModule(game, locale, messages);

  const seoTitle = formatMessage(messages.seo.coupleGameTitleForCouples, {
    title: localizedGame.title,
  });
  const seoDescriptionRaw = formatMessage(messages.seo.coupleGameDescTemplate, {
    title: localizedGame.title,
    count: localizedGame.questionCount,
    time: localizedGame.estimatedTime,
  });
  const seoDescription =
    seoDescriptionRaw.length <= 160
      ? seoDescriptionRaw
      : `${seoDescriptionRaw.slice(0, 157).trimEnd()}...`;

  return buildPageMetadata({
    title: seoTitle,
    description: seoDescription,
    path: `/couple-games/${game.slug}`,
    locale,
    ogTitle: seoTitle,
    noIndex: slug !== game.slug,
  });
}

export default async function CoupleGamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = gameBySlug(slug);
  if (!game) notFound();

  const locale = await getRequestLocale();
  if (slug !== game.slug) {
    permanentRedirect(
      buildAbsoluteLocalizedUrl(`/couple-games/${game.slug}`, locale)
    );
  }
  const messages = getMessages(locale);
  const localizedGame = localizeGameModule(game, locale, messages);

  const related = coupleGames
    .filter((item) => item.category === game.category && item.slug !== game.slug)
    .slice(0, 3);

  const samplePrompts = [0, 1, 2]
    .map((idx) =>
      formatSamplePrompt(
        game,
        idx,
        messages.coupleGames.player.truth,
        messages.coupleGames.player.dare
      )
    )
    .filter((text): text is string => Boolean(text));

  const seoDescriptionRaw = formatMessage(messages.seo.coupleGameDescTemplate, {
    title: localizedGame.title,
    count: localizedGame.questionCount,
    time: localizedGame.estimatedTime,
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd(
    [
      { name: messages.common.home, path: "/" },
      { name: messages.nav.coupleGames, path: "/couple-games" },
      { name: localizedGame.title, path: `/couple-games/${game.slug}` },
    ],
    locale
  );

  const gameSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: localizedGame.title,
    url: buildAbsoluteLocalizedUrl(`/couple-games/${game.slug}`, locale),
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    inLanguage: locale,
    description: seoDescriptionRaw,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(gameSchema) }}
      />
      <CoupleGamePlayer game={game} />
      <CoupleGameDetails
        game={game}
        related={related}
        initialSamplePrompts={samplePrompts}
      />
    </>
  );
}
