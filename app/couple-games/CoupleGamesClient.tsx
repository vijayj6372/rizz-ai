"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Flame,
  Heart,
  MessageCircle,
  Search,
  SlidersHorizontal,
  Star,
  Wand2,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SettingsSheet } from "@/components/SettingsSheet";
import { useLanguage } from "@/context/LanguageContext";
import {
  coupleGames,
  localizeGameModule,
  type GameCategory,
} from "@/data/coupleGamesData";
import styles from "./CoupleGames.module.css";

const FAVORITES_KEY = "rizz-couple-game-favorites";

const CATEGORY_COLORS: Record<GameCategory, { accent: string; pill: string; text: string }> = {
  classics: { accent: "#F66668", pill: "#FFF0F2", text: "#C82D42" },
  conversation: { accent: "#4F6DF5", pill: "#EEF2FF", text: "#3048C5" },
  fun: { accent: "#F59E0B", pill: "#FFFBEB", text: "#B45309" },
  romance: { accent: "#E8455C", pill: "#FFF0F3", text: "#BE185D" },
  lifestyle: { accent: "#10B981", pill: "#ECFDF5", text: "#047857" },
};

const CATEGORY_ICONS: Record<GameCategory, LucideIcon> = {
  classics: Zap,
  conversation: MessageCircle,
  fun: Star,
  romance: Heart,
  lifestyle: Compass,
};

const FEATURED_ICONS: LucideIcon[] = [Flame, Heart, Zap, Compass, Star];

const TOOL_VISUALS = [
  { icon: Heart, accent: "#F66668", iconColor: "#F66668", featured: false },
  { icon: MessageCircle, accent: "#0A84FF", iconColor: "#0A84FF", featured: false },
  { icon: Flame, accent: "#FFA229", iconColor: "#E87A1C", featured: false },
  { icon: Star, accent: "#9B95F5", iconColor: "#6E65E5", featured: true },
] as const;

export function CoupleGamesClient() {
  const { language, messages, localizeHref } = useLanguage();
  const cg = messages.coupleGames;
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "favs" | GameCategory>("all");
  const [favSlugs, setFavSlugs] = useState<string[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "{}") as Record<
        string,
        string[]
      >;
      setFavSlugs(Object.keys(saved).filter((slug) => (saved[slug] || []).length > 0));
    } catch (error) {
      console.error("Unable to load saved couple games.", error);
    }
  }, []);

  const localizedGames = useMemo(
    () => coupleGames.map((game) => localizeGameModule(game, language, messages)),
    [language, messages]
  );

  const totalQuestions = useMemo(
    () => coupleGames.reduce((sum, game) => sum + game.questionCount, 0),
    []
  );

  const filteredGames = useMemo(() => {
    const query = search.trim().toLowerCase();
    return localizedGames.filter((game) => {
      if (activeCategory === "favs" && !favSlugs.includes(game.slug)) return false;
      if (
        activeCategory !== "all" &&
        activeCategory !== "favs" &&
        game.category !== activeCategory
      ) {
        return false;
      }
      if (!query) return true;
      return (
        game.title.toLowerCase().includes(query) ||
        game.description.toLowerCase().includes(query) ||
        game.categoryName.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, favSlugs, localizedGames, search]);

  const categoryKeys: GameCategory[] = ["classics", "conversation", "fun", "romance", "lifestyle"];

  return (
    <>
      <div className={styles.page}>
        <Navbar onOpenSettings={() => setSheetOpen(true)} />

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="couple-games-title">
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>
              <SlidersHorizontal size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              {cg.eyebrow}
            </p>
            <h1 id="couple-games-title" className={styles.heroTitle}>
              {cg.heroTitle1}
              <br />
              <span>{cg.heroTitle2}</span>
            </h1>
            <p className={styles.heroDescription}>
              {cg.heroDesc}
            </p>
            <div className={styles.heroActions}>
              <a href="#game-library" className={styles.heroButton}>
                {cg.findYourGame} <ArrowRight size={17} aria-hidden="true" />
              </a>
              <span className={styles.heroNote}>
                <Heart size={14} aria-hidden="true" />
                {cg.justTwoOfYou}
              </span>
            </div>
          </div>

          <div className={styles.heroArt} aria-hidden="true">
            <div className={styles.deckCardBack}>
              <span className={styles.cardIndex}>02</span>
              <Wand2 size={28} strokeWidth={1.75} className="shrink-0" />
              <span>{cg.deckBackLabel}</span>
            </div>
            <div className={styles.deckCardMiddle}>
              <span className={styles.cardIndex}>{cg.deckMiddleTop}</span>
              <Heart size={22} />
              <span>{cg.deckMiddleText}</span>
            </div>
            <div className={styles.deckCardFront}>
              <div className={styles.cardFrontHeader}>
                <span>{cg.promptCardHeader}</span>
                <MessageCircle size={17} />
              </div>
              <p>{cg.promptCardText}</p>
              <span className={styles.cardFrontFooter}>{cg.promptCardFooter}</span>
            </div>
            <div className={styles.heroSticker}>
              <Heart size={14} fill="currentColor" />
              {cg.stickerLabel}
            </div>
          </div>
        </section>

        <section className={styles.featuredSection} aria-labelledby="featured-games-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionKicker}>{cg.shortlistKicker}</p>
              <h2 id="featured-games-title">{cg.shortlistTitle}</h2>
            </div>
            <p>{cg.shortlistDesc}</p>
          </div>
          <div className={styles.featureGrid}>
            {cg.featuredShortcuts.map((item, index) => {
              const Icon = FEATURED_ICONS[index % FEATURED_ICONS.length];
              return (
                <Link
                  key={item.slug}
                  href={localizeHref(`/couple-games/${item.slug}`)}
                  className={`${styles.featureCard} ${styles[`featureCard${(index % 3) + 1}`]}`}
                >
                  <span className={styles.featureIcon} aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <span className={styles.featureContent}>
                    <span className={styles.featureBadge}>{item.badge}</span>
                    <span className={styles.featureTitle}>{item.title}</span>
                    <span className={styles.featureSubtitle}>{item.subtitle}</span>
                  </span>
                  <ArrowRight className={styles.featureArrow} size={18} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </section>

        <section
          className={styles.library}
          id="game-library"
          aria-labelledby="game-library-title"
        >
          <div className={styles.libraryHeading}>
            <div>
              <p className={styles.sectionKicker}>{cg.fullDeckKicker}</p>
              <h2 id="game-library-title">{cg.fullDeckTitle}</h2>
              <p>{cg.fullDeckDesc}</p>
            </div>
            <span className={styles.libraryCount}>
              {coupleGames.length} {cg.gamesCountLabel} <span aria-hidden="true">/</span>{" "}
              {totalQuestions.toLocaleString()} {cg.questionsCountLabel}
            </span>
          </div>

          <div className={styles.catalogControls}>
            <label className={styles.searchField}>
              <Search size={18} className={styles.searchIcon} aria-hidden="true" />
              <span className={styles.srOnly}>{cg.searchAria}</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={cg.searchPlaceholder}
                className={styles.searchInput}
              />
            </label>

            <div className={styles.filterList} aria-label={cg.fullDeckTitle}>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                aria-pressed={activeCategory === "all"}
                className={`${styles.filterButton} ${activeCategory === "all" ? styles.filterActive : ""}`}
              >
                {cg.filterAll} <span>{coupleGames.length}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("favs")}
                aria-pressed={activeCategory === "favs"}
                className={`${styles.filterButton} ${activeCategory === "favs" ? styles.filterActive : ""}`}
              >
                <Heart size={14} aria-hidden="true" />
                {cg.filterSaved} <span>{favSlugs.length}</span>
              </button>
              {categoryKeys.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`${styles.filterButton} ${activeCategory === category ? styles.filterActive : ""}`}
                >
                  {cg.categories[category]}
                </button>
              ))}
            </div>
          </div>

          <p className={styles.resultsCount} aria-live="polite">
            {filteredGames.length === coupleGames.length
              ? cg.showingAll
              : `${filteredGames.length} ${
                  filteredGames.length === 1 ? cg.gameFoundSingular : cg.gamesFoundPlural
                }`}
          </p>

          {filteredGames.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyIcon} aria-hidden="true">
                <Search size={22} />
              </span>
              <h3>{cg.noGamesTitle}</h3>
              <p>{cg.noGamesDesc}</p>
              <button
                type="button"
                className={styles.clearFilters}
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
              >
                {cg.showAllGames}
              </button>
            </div>
          ) : activeCategory === "all" && !search.trim() ? (
            <div className={styles.categoryGroups}>
              {categoryKeys.map((cat) => {
                const groupGames = filteredGames.filter((g) => g.category === cat);
                if (groupGames.length === 0) return null;
                const colors = CATEGORY_COLORS[cat];
                return (
                  <div key={cat} className={styles.categoryGroup}>
                    <div className={styles.categoryGroupHeader}>
                      <div className={styles.categoryGroupLeft}>
                        <span
                          className={styles.categoryDot}
                          style={{ backgroundColor: colors.accent }}
                          aria-hidden="true"
                        />
                        <h3 className={styles.categoryGroupTitle}>
                          {cg.categories[cat]}
                        </h3>
                      </div>
                      <span className={styles.categoryGroupCount}>
                        {groupGames.length} {cg.gamesCountLabel}
                      </span>
                    </div>

                    <div className={styles.gameGrid}>
                      {groupGames.map((game) => (
                        <Link
                          key={game.slug}
                          href={localizeHref(`/couple-games/${game.slug}`)}
                          className={styles.gameCard}
                        >
                          <span className={styles.gameEmoji} aria-hidden="true">
                            {game.emoji}
                          </span>
                          <div className={styles.gameCardBody}>
                            <h4 className={styles.gameTitle}>{game.title}</h4>
                            <p className={styles.gameMeta}>
                              {game.questionCount} {cg.questionsUnit} · {messages.common.freeForever}
                            </p>
                          </div>
                          <ArrowRight className={styles.gameArrow} size={16} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles.gameGrid}>
              {filteredGames.map((game) => (
                <Link
                  key={game.slug}
                  href={localizeHref(`/couple-games/${game.slug}`)}
                  className={styles.gameCard}
                >
                  <span className={styles.gameEmoji} aria-hidden="true">
                    {game.emoji}
                  </span>
                  <div className={styles.gameCardBody}>
                    <h3 className={styles.gameTitle}>{game.title}</h3>
                    <p className={styles.gameMeta}>
                      {game.questionCount} {cg.questionsUnit} · {messages.common.freeForever}
                    </p>
                  </div>
                  <ArrowRight className={styles.gameArrow} size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className={styles.moreSection} aria-labelledby="more-tools-title">
          <div className={styles.moreHeading}>
            <div>
              <p className={styles.sectionKicker}>{cg.whileHereKicker}</p>
              <h2 id="more-tools-title">{cg.moreTitle}</h2>
              <p>{cg.moreDesc}</p>
            </div>
            <span className={styles.moreCount}>{cg.toolsCount}</span>
          </div>
          <div className={styles.moreGrid}>
            {cg.moreTools.map((tool, index) => {
              const visual = TOOL_VISUALS[index % TOOL_VISUALS.length];
              const Icon = visual.icon;
              return (
                <Link
                  key={tool.href}
                  href={localizeHref(tool.href)}
                  className={`${styles.toolCard} ${visual.featured ? styles.toolCardFeatured : ""}`}
                  style={
                    visual.featured
                      ? { borderLeft: `3px solid ${visual.accent}` }
                      : undefined
                  }
                >
                  <Icon size={18} strokeWidth={1.75} className="shrink-0" style={{ color: visual.iconColor }} aria-hidden="true" />
                  <span className={styles.toolCopy}>
                    <span className={styles.toolTitle}>{tool.label}</span>
                    <span className={styles.toolDescription}>{tool.desc}</span>
                  </span>
                  <span className={styles.toolAction}>
                    {messages.common.explore} <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerEyebrow}>
            <MessageCircle size={15} aria-hidden="true" />
            {cg.footerEyebrow}
          </p>
          <h2>{cg.footerTitle}</h2>
          <p className={styles.footerDescription}>
            {cg.footerDesc}
          </p>
          <div className={styles.footerActions}>
            <Link href={localizeHref("/upload-screenshot")} className={styles.footerPrimary}>
              {cg.footerPrimary} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={localizeHref("/lovetest")} className={styles.footerSecondary}>
              {cg.footerSecondary}
            </Link>
          </div>
        </div>
      </footer>

      </div>

      <SettingsSheet isOpen={sheetOpen} onCloseAction={() => setSheetOpen(false)} />
    </>
  );
}
