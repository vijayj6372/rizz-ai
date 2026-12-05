"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Flame,
  Heart,
  MessageCircle,
  Rocket,
  Search,
  Skull,
  Sparkles,
  Star,
  Wand2,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BackIconButton } from "@/components/BackIconButton";
import {
  coupleGames,
  gameCategoryLabels,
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

const FEATURED_SHORTCUTS = [
  {
    slug: "would-you-rather-for-couples",
    title: "Would You Rather",
    subtitle: "Impossible choices, excellent stories",
    icon: Zap,
    badge: "A crowd favorite",
  },
  {
    slug: "36-questions-to-fall-in-love",
    title: "36 Questions to Fall in Love",
    subtitle: "A classic for getting closer",
    icon: Heart,
    badge: "The deep-talk deck",
  },
  {
    slug: "truth-or-dare-for-couples",
    title: "Truth or Dare",
    subtitle: "A little honesty, a little chaos",
    icon: Flame,
    badge: "For the playful ones",
  },
];

const MORE_DATING_TOOLS = [
  {
    href: "/firefun",
    label: "FireFun AI",
    desc: "Marriage odds & chemistry analyzer",
    icon: Flame,
    accent: "#0A84FF",
    iconBg: "#EAF4FF",
    iconColor: "#0A84FF",
  },
  {
    href: "/hot-or-not",
    label: "Hot or Not",
    desc: "Compare photos with friends",
    icon: Zap,
    accent: "#FFA229",
    iconBg: "#FFF6E8",
    iconColor: "#E87A1C",
  },
  {
    href: "/rate-my-crush",
    label: "Rate My Crush",
    desc: "Crush potential & attraction scan",
    icon: Heart,
    accent: "#F66668",
    iconBg: "#FFF0F2",
    iconColor: "#F66668",
  },
  {
    href: "/roast-my-selfie",
    label: "Roast My Selfie",
    desc: "Brutal honesty & glow-up advice",
    icon: Skull,
    accent: "#5D6588",
    iconBg: "#EEF3FF",
    iconColor: "#3E4463",
  },
  {
    href: "/lovelife",
    label: "LoveLife Calculator",
    desc: "Zodiac, love languages & future",
    icon: Star,
    accent: "#9B95F5",
    iconBg: "#EFEDFF",
    iconColor: "#6E65E5",
  },
  {
    href: "/looksmaxing/tips",
    label: "Glow-up Guide",
    desc: "Science-backed aesthetics roadmap",
    icon: Wand2,
    accent: "#F66668",
    iconBg: "#FFF0F2",
    iconColor: "#E8455C",
  },
  {
    href: "/fun-features",
    label: "All Features Hub",
    desc: "Explore all 10+ dating tools",
    icon: Rocket,
    accent: "#0A84FF",
    iconBg: "#EAF4FF",
    iconColor: "#0A84FF",
    featured: true,
  },
];

export default function CoupleGamesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "favs" | GameCategory>("all");
  const [favSlugs, setFavSlugs] = useState<string[]>([]);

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

  const totalQuestions = useMemo(
    () => coupleGames.reduce((sum, game) => sum + game.questionCount, 0),
    []
  );

  const filteredGames = useMemo(() => {
    const query = search.trim().toLowerCase();
    return coupleGames.filter((game) => {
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
  }, [activeCategory, favSlugs, search]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brandGroup}>
            <BackIconButton fallbackHref="/" variant="light" />
            <Link href="/" className={styles.brand}>
              <span className={styles.brandMark} aria-hidden="true">
                <Zap size={19} fill="currentColor" />
              </span>
              <span>
                Rizz<span className={styles.brandAccent}>AI</span> Games
              </span>
            </Link>
          </div>
          <div className={styles.headerStats} aria-label="Game collection size">
            <span>{coupleGames.length} games</span>
            <span>{totalQuestions.toLocaleString()} questions</span>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="couple-games-title">
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>
              <Sparkles size={15} aria-hidden="true" />
              Made for your next date night
            </p>
            <h1 id="couple-games-title" className={styles.heroTitle}>
              Pick a game.
              <br />
              <span>Get talking.</span>
            </h1>
            <p className={styles.heroDescription}>
              {coupleGames.length} ways to turn “how was your day?” into your favorite part of the
              evening. Free to play, no sign-up.
            </p>
            <div className={styles.heroActions}>
              <a href="#game-library" className={styles.heroButton}>
                Find your game <ArrowRight size={17} aria-hidden="true" />
              </a>
              <span className={styles.heroNote}>
                <Heart size={14} aria-hidden="true" />
                Just the two of you
              </span>
            </div>
          </div>

          <div className={styles.heroArt} aria-hidden="true">
            <div className={styles.deckCardBack}>
              <span className={styles.cardIndex}>02</span>
              <Sparkles size={30} />
              <span>Questions<br />for two</span>
            </div>
            <div className={styles.deckCardMiddle}>
              <span className={styles.cardIndex}>A little closer</span>
              <Heart size={22} />
              <span>36 questions<br />to fall in love</span>
            </div>
            <div className={styles.deckCardFront}>
              <div className={styles.cardFrontHeader}>
                <span>Tonight&apos;s prompt</span>
                <MessageCircle size={17} />
              </div>
              <p>What&apos;s one tiny thing I do that always makes you smile?</p>
              <span className={styles.cardFrontFooter}>A good one to start with</span>
            </div>
            <div className={styles.heroSticker}>
              <Heart size={14} fill="currentColor" />
              Made for two
            </div>
          </div>
        </section>

        <section className={styles.featuredSection} aria-labelledby="featured-games-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionKicker}>THE SHORTLIST</p>
              <h2 id="featured-games-title">Good places to start</h2>
            </div>
            <p>Three favorites for when you don&apos;t feel like choosing.</p>
          </div>
          <div className={styles.featureGrid}>
            {FEATURED_SHORTCUTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.slug}
                  href={`/couple-games/${item.slug}`}
                  className={`${styles.featureCard} ${styles[`featureCard${index + 1}`]}`}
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
              <p className={styles.sectionKicker}>THE FULL DECK</p>
              <h2 id="game-library-title">Find your kind of fun</h2>
              <p>From quick laughs to questions that stay with you.</p>
            </div>
            <span className={styles.libraryCount}>
              {coupleGames.length} games <span aria-hidden="true">/</span>{" "}
              {totalQuestions.toLocaleString()} questions
            </span>
          </div>

          <div className={styles.catalogControls}>
            <label className={styles.searchField}>
              <Search size={18} className={styles.searchIcon} aria-hidden="true" />
              <span className={styles.srOnly}>Search couple games</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={`Search ${coupleGames.length} games`}
                className={styles.searchInput}
              />
            </label>

            <div className={styles.filterList} aria-label="Filter games by category">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                aria-pressed={activeCategory === "all"}
                className={`${styles.filterButton} ${activeCategory === "all" ? styles.filterActive : ""}`}
              >
                All <span>{coupleGames.length}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("favs")}
                aria-pressed={activeCategory === "favs"}
                className={`${styles.filterButton} ${activeCategory === "favs" ? styles.filterActive : ""}`}
              >
                <Heart size={14} aria-hidden="true" />
                Saved <span>{favSlugs.length}</span>
              </button>
              {(Object.keys(gameCategoryLabels) as GameCategory[]).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`${styles.filterButton} ${activeCategory === category ? styles.filterActive : ""}`}
                >
                  {gameCategoryLabels[category]}
                </button>
              ))}
            </div>
          </div>

          <p className={styles.resultsCount} aria-live="polite">
            {filteredGames.length === coupleGames.length
              ? "Showing all games"
              : `${filteredGames.length} ${filteredGames.length === 1 ? "game" : "games"} found`}
          </p>

          {filteredGames.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyIcon} aria-hidden="true">
                <Search size={22} />
              </span>
              <h3>No games found</h3>
              <p>Try another search or choose a different category.</p>
              <button
                type="button"
                className={styles.clearFilters}
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
              >
                Show all games
              </button>
            </div>
          ) : (
            <div className={styles.gameGrid}>
              {filteredGames.map((game) => {
                const colors = CATEGORY_COLORS[game.category];
                const Icon = CATEGORY_ICONS[game.category];
                return (
                  <Link
                    key={game.slug}
                    href={`/couple-games/${game.slug}`}
                    className={styles.gameCard}
                    style={{ borderTopColor: colors.accent }}
                  >
                    <div className={styles.gameCardTop}>
                      <span
                        className={styles.gameIcon}
                        style={{ backgroundColor: colors.pill, color: colors.text }}
                        aria-hidden="true"
                      >
                        <Icon size={20} />
                      </span>
                      <span
                        className={styles.questionCount}
                        style={{ backgroundColor: colors.pill, color: colors.text }}
                      >
                        {game.questionCount} questions
                      </span>
                    </div>
                    <span className={styles.gameCategory} style={{ color: colors.text }}>
                      {game.categoryName}
                    </span>
                    <h3 className={styles.gameTitle}>{game.title}</h3>
                    <p className={styles.gameDescription}>{game.description}</p>
                    <div className={styles.gameCardFooter}>
                      <span>{game.estimatedTime}</span>
                      <span className={styles.playLink}>
                        Play now <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        <section className={styles.moreSection} aria-labelledby="more-tools-title">
          <div className={styles.moreHeading}>
            <div>
              <p className={styles.sectionKicker}>WHILE YOU&apos;RE HERE</p>
              <h2 id="more-tools-title">More ways to spark a connection</h2>
              <p>Playful tools for your chats, crushes, and glow-up plans.</p>
            </div>
            <span className={styles.moreCount}>{MORE_DATING_TOOLS.length} tools</span>
          </div>
          <div className={styles.moreGrid}>
            {MORE_DATING_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className={`${styles.toolCard} ${tool.featured ? styles.toolCardFeatured : ""}`}
                  style={
                    tool.featured
                      ? { borderLeft: `3px solid ${tool.accent}` }
                      : undefined
                  }
                >
                  <span
                    className={styles.toolIcon}
                    style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                    aria-hidden="true"
                  >
                    <Icon size={21} />
                  </span>
                  <span className={styles.toolCopy}>
                    <span className={styles.toolTitle}>{tool.label}</span>
                    <span className={styles.toolDescription}>{tool.desc}</span>
                  </span>
                  <span className={styles.toolAction}>
                    Explore <ArrowRight size={15} aria-hidden="true" />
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
            More good conversations start here
          </p>
          <h2>Need a little help with your next message?</h2>
          <p className={styles.footerDescription}>
            Get a second opinion on your chat or find the right words for your next move.
          </p>
          <div className={styles.footerActions}>
            <Link href="/upload-screenshot" className={styles.footerPrimary}>
              Try AI Wingman <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/pickup-line" className={styles.footerSecondary}>
              Make a pickup line
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
