"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, MessageCircle, ShieldCheck, Wand2 } from "lucide-react";
import {
  formatMessage,
  useLanguage,
} from "@/context/LanguageContext";
import { localizeGameModule, type GameModule } from "@/data/coupleGamesData";
import styles from "./CoupleGameDetails.module.css";

const CATEGORY_ACCENTS = {
  classics: "#C82D42",
  conversation: "#3048C5",
  fun: "#B45309",
  romance: "#BE185D",
  lifestyle: "#047857",
} as const;

interface CoupleGameDetailsProps {
  game: GameModule;
  related: GameModule[];
  initialSamplePrompts: string[];
}

export function CoupleGameDetails({
  game,
  related,
  initialSamplePrompts,
}: CoupleGameDetailsProps) {
  const { language, messages, localizeHref } = useLanguage();
  const localizedGame = localizeGameModule(game, language, messages);
  const localizedRelated = related.map((r) => localizeGameModule(r, language, messages));
  const accent = CATEGORY_ACCENTS[game.category];

  const [translatedSamples, setTranslatedSamples] = useState<Record<string, string[]>>({});
  const cacheKey = `rizz_tr_samples_v1:${language}:${game.slug}`;

  useEffect(() => {
    if (language === "en" || initialSamplePrompts.length === 0) return;

    try {
      const cached = window.localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as string[];
        if (Array.isArray(parsed) && parsed.length === initialSamplePrompts.length) {
          setTranslatedSamples((prev) => ({ ...prev, [cacheKey]: parsed }));
          return;
        }
      }
    } catch {
      // Ignore cache read failures
    }

    let cancelled = false;
    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        targetLanguage: language,
        items: initialSamplePrompts,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { translations?: string[] } | null) => {
        if (cancelled || !data?.translations || !Array.isArray(data.translations)) return;
        const nextList = data.translations;
        setTranslatedSamples((prev) => ({ ...prev, [cacheKey]: nextList }));
        try {
          window.localStorage.setItem(cacheKey, JSON.stringify(nextList));
        } catch {
          // Ignore quota errors
        }
      })
      .catch(() => {
        // Silently retain originals on network issue
      });

    return () => {
      cancelled = true;
    };
  }, [language, cacheKey, initialSamplePrompts]);

  const activeSamples =
    language === "en"
      ? initialSamplePrompts
      : translatedSamples[cacheKey] || initialSamplePrompts;

  return (
    <section className={styles.details} aria-labelledby="game-details-title">
      <div className={styles.detailsInner}>
        <div className={styles.detailsTop}>
          <div className={styles.detailsCopy}>
            <p className={styles.category}>
              <span className={styles.categoryDot} style={{ backgroundColor: accent }} />
              {localizedGame.categoryName}
            </p>
            <h1 id="game-details-title" className={styles.title}>
              {localizedGame.title}{" "}
              <span>{messages.coupleGames.details.forCouplesSuffix}</span>
            </h1>
            <p className={styles.description}>
              {messages.coupleGames.details.freeNoSignupPrefix}{" "}
              {localizedGame.bestFor.toLowerCase()}. {localizedGame.description}
            </p>
          </div>

          <dl className={styles.facts} aria-label={messages.coupleGames.details.gameDetailsAria}>
            <div className={styles.fact}>
              <dt>
                <MessageCircle size={16} aria-hidden="true" />
                {messages.coupleGames.details.questionsLabel}
              </dt>
              <dd>{localizedGame.questionCount}</dd>
            </div>
            <div className={styles.fact}>
              <dt>
                <Clock3 size={16} aria-hidden="true" />
                {messages.coupleGames.details.playTimeLabel}
              </dt>
              <dd>{localizedGame.estimatedTime}</dd>
            </div>
            <div className={styles.fact}>
              <dt>
                <ShieldCheck size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                {messages.coupleGames.details.signUpLabel}
              </dt>
              <dd>{messages.coupleGames.details.notRequired}</dd>
            </div>
          </dl>
        </div>

        {activeSamples.length > 0 && (
          <div className={styles.sampleSection} aria-labelledby="sample-prompts-title">
            <h2 id="sample-prompts-title" className={styles.sampleHeading}>
              {messages.coupleGames.details.sampleHeading}
            </h2>
            <p className={styles.sampleIntro}>
              {messages.coupleGames.details.sampleIntro}
            </p>
            <ul className={styles.sampleList}>
              {activeSamples.map((prompt, index) => (
                <li key={`${game.slug}-sample-${index}`} className={styles.sampleItem}>
                  {prompt}
                </li>
              ))}
            </ul>
          </div>
        )}

        {localizedRelated.length > 0 && (
          <div className={styles.related}>
            <div className={styles.relatedHeading}>
              <div>
                <h2>{messages.coupleGames.details.stayInMood}</h2>
                <p>
                  {formatMessage(messages.coupleGames.details.moreFromCategory, {
                    category: localizedGame.categoryName,
                  })}
                </p>
              </div>
              <Link href={localizeHref("/couple-games")} className={styles.allGamesLink}>
                {messages.coupleGames.details.browseAllGames} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <nav className={styles.relatedGrid} aria-label={messages.coupleGames.fullDeckTitle}>
              {localizedRelated.map((item) => (
                <Link
                  key={item.slug}
                  href={localizeHref(`/couple-games/${item.slug}`)}
                  className={styles.relatedCard}
                  style={{ borderLeftColor: accent }}
                >
                  <span className={styles.relatedIcon} aria-hidden="true">
                    <Wand2 size={16} strokeWidth={1.75} className="shrink-0" />
                  </span>
                  <span className={styles.relatedCopy}>
                    <span className={styles.relatedTitle}>{item.title}</span>
                    <span className={styles.relatedFacts}>
                      <span>
                        {item.questionCount} {messages.coupleGames.questionsUnit}
                      </span>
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
  );
}
