import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Clock3, MessageCircle, ShieldCheck, Wand2 } from "lucide-react";
import CoupleGamePlayer from "./CoupleGamePlayer";
import styles from "./CoupleGameDetails.module.css";
import { catalogSlugs, coupleGames, gameBySlug, gameCategoryLabels } from "@/data/coupleGamesData";

const CATEGORY_ACCENTS = {
  classics: "#C82D42",
  conversation: "#3048C5",
  fun: "#B45309",
  romance: "#BE185D",
  lifestyle: "#047857",
} as const;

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

  return {
    title: `${game.title} for Couples - Free Online Game | Rizz AI`,
    description: `${game.description} Play this free ${game.title.toLowerCase()} game online with ${game.questionCount} couple prompts.`,
    alternates: { canonical: `https://www.rizzai.space/couple-games/${game.slug}` },
    openGraph: {
      title: `${game.title} for Couples | Rizz AI`,
      description: game.description,
      url: `https://www.rizzai.space/couple-games/${game.slug}`,
      type: "website",
    },
  };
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

  return (
    <>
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
                A free, no-sign-up game for {game.bestFor.toLowerCase()}.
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
