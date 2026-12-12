import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Clock3, MessageCircle, ShieldCheck, Wand2 } from "lucide-react";
import CoupleGamePlayer from "./CoupleGamePlayer";
import styles from "./CoupleGameDetails.module.css";
import {
  catalogSlugs,
  coupleGames,
  gameBySlug,
  gameCategoryLabels,
  type GameModule,
} from "@/data/coupleGamesData";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const CATEGORY_ACCENTS = {
  classics: "#C82D42",
  conversation: "#3048C5",
  fun: "#B45309",
  romance: "#BE185D",
  lifestyle: "#047857",
} as const;

function buildGameSeoTitle(gameTitle: string): string {
  return /couple|partner|husband|wife|boyfriend|girlfriend|marriage|fiance|fiancé/i.test(gameTitle)
    ? gameTitle
    : `${gameTitle} for Couples`;
}

function buildGameSeoDescription(game: GameModule): string {
  const full = `Play ${game.title} online free with ${game.questionCount} interactive prompts for couples. Estimated ${game.estimatedTime} — ${game.bestFor.toLowerCase()}, no sign-up.`;
  return full.length <= 160 ? full : `${full.slice(0, 157).trimEnd()}...`;
}

function formatSamplePrompt(game: GameModule, idx: number): string | null {
  const item = game.questions[idx];
  if (!item) return null;
  if (game.mechanic === "two-choice" && item.optionA && item.optionB) {
    return `${item.optionA} — or — ${item.optionB}`;
  }
  if (game.mechanic === "truth-or-dare" && (item.truth || item.dare)) {
    return item.truth ? `Truth: ${item.truth}` : `Dare: ${item.dare}`;
  }
  return item.text || null;
}

export function generateStaticParams() {
  return Array.from(new Set([...coupleGames.map((game) => game.slug), ...catalogSlugs])).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = gameBySlug(slug);
  if (!game) return {};

  const seoTitle = buildGameSeoTitle(game.title);
  const seoDescription = buildGameSeoDescription(game);

  return buildPageMetadata({
    title: seoTitle,
    description: seoDescription,
    path: `/couple-games/${game.slug}`,
    ogTitle: `${seoTitle} | Rizz AI`,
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

  const related = coupleGames
    .filter((item) => item.category === game.category && item.slug !== game.slug)
    .slice(0, 3);
  const accent = CATEGORY_ACCENTS[game.category];
  const samplePrompts = [0, 1, 2]
    .map((idx) => formatSamplePrompt(game, idx))
    .filter((text): text is string => Boolean(text));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Couple Games", path: "/couple-games" },
    { name: game.title, path: `/couple-games/${game.slug}` },
  ]);

  const gameSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: buildGameSeoTitle(game.title),
    url: `${SITE_URL}/couple-games/${game.slug}`,
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    description: buildGameSeoDescription(game),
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
      <section className={styles.details} aria-labelledby="game-details-title">
        <div className={styles.detailsInner}>
          <div className={styles.detailsTop}>
            <div className={styles.detailsCopy}>
              <p className={styles.category}>
                <span className={styles.categoryDot} style={{ backgroundColor: accent }} />
                {gameCategoryLabels[game.category]}
              </p>
              <h1 id="game-details-title" className={styles.title}>
                {game.title} <span>for couples</span>
              </h1>
              <p className={styles.description}>
                A free, no-sign-up game for {game.bestFor.toLowerCase()}. {game.description}
              </p>
            </div>

            <dl className={styles.facts} aria-label="Game details">
              <div className={styles.fact}>
                <dt>
                  <MessageCircle size={16} aria-hidden="true" />
                  Questions
                </dt>
                <dd>{game.questionCount}</dd>
              </div>
              <div className={styles.fact}>
                <dt>
                  <Clock3 size={16} aria-hidden="true" />
                  Play time
                </dt>
                <dd>{game.estimatedTime}</dd>
              </div>
              <div className={styles.fact}>
                <dt>
                  <ShieldCheck size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  Sign-up
                </dt>
                <dd>Not required</dd>
              </div>
            </dl>
          </div>

          {samplePrompts.length > 0 && (
            <div className={styles.sampleSection} aria-labelledby="sample-prompts-title">
              <h2 id="sample-prompts-title" className={styles.sampleHeading}>
                Sample {game.title} prompts
              </h2>
              <p className={styles.sampleIntro}>
                Take turns answering each prompt above or save your favorites as you play through all {game.questionCount} cards.
              </p>
              <ul className={styles.sampleList}>
                {samplePrompts.map((prompt, index) => (
                  <li key={`${game.slug}-sample-${index}`} className={styles.sampleItem}>
                    {prompt}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className={styles.related}>
              <div className={styles.relatedHeading}>
                <div>
                  <h2>Stay in the same mood</h2>
                  <p>More from {gameCategoryLabels[game.category].toLowerCase()}.</p>
                </div>
                <Link href="/couple-games" className={styles.allGamesLink}>
                  Browse all games <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <nav className={styles.relatedGrid} aria-label="Related couple games">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/couple-games/${item.slug}`}
                    className={styles.relatedCard}
                    style={{ borderLeftColor: accent }}
                  >
                    <span className={styles.relatedIcon} aria-hidden="true">
                      <Wand2 size={16} strokeWidth={1.75} className="shrink-0" />
                    </span>
                    <span className={styles.relatedCopy}>
                      <span className={styles.relatedTitle}>{item.title}</span>
                      <span className={styles.relatedFacts}>
                        <span>{item.questionCount} questions</span>
                        <span>{item.estimatedTime}</span>
                      </span>
                    </span>
                    <ArrowRight className={styles.relatedArrow} size={17} aria-hidden="true" />
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
