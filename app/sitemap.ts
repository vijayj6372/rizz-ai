import type { MetadataRoute } from "next";
import { coupleGames } from "@/data/coupleGamesData";
import { LANGUAGES } from "@/lib/i18n";
import { buildAbsoluteLocalizedUrl, buildHreflangAlternates } from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-12-13T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const primaryToolRoutes = [
    "/pickup-line",
    "/looksmaxing",
    "/looksmaxing/tips",
    "/hot-or-not",
    "/lovetest",
    "/couple-games",
    "/rate-my-crush",
    "/upload-screenshot",
  ];

  const secondaryRoutes = [
    "/roast-my-selfie",
    "/lovelife",
    "/firefun",
    "/fun-features",
    "/looksmaxing/app",
  ];

  const infoRoutes = ["/about", "/contact", "/privacy", "/terms", "/cookies"];

  const buildLocalizedEntries = (
    routePath: string,
    changeFrequency: "daily" | "weekly" | "monthly",
    priority: number
  ): MetadataRoute.Sitemap => {
    const alternates = { languages: buildHreflangAlternates(routePath) };
    return LANGUAGES.map((lang) => ({
      url: buildAbsoluteLocalizedUrl(routePath, lang.code),
      lastModified: LAST_MODIFIED,
      changeFrequency,
      priority: lang.code === "en" ? priority : Math.max(0.4, Number((priority - 0.1).toFixed(1))),
      alternates,
    }));
  };

  const coreEntries: MetadataRoute.Sitemap = [
    ...buildLocalizedEntries("/", "daily", 1.0),
    ...primaryToolRoutes.flatMap((r) => buildLocalizedEntries(r, "daily", 0.9)),
    ...secondaryRoutes.flatMap((r) => buildLocalizedEntries(r, "weekly", 0.8)),
    ...infoRoutes.flatMap((r) => buildLocalizedEntries(r, "monthly", 0.5)),
  ];

  const coupleGameEntries: MetadataRoute.Sitemap = coupleGames.map((game) => {
    const gamePath = `/couple-games/${game.slug}`;
    return {
      url: buildAbsoluteLocalizedUrl(gamePath, "en"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: {
        languages: buildHreflangAlternates(gamePath),
      },
    };
  });

  return [...coreEntries, ...coupleGameEntries];
}
