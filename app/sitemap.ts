import type { MetadataRoute } from "next";
import { coupleGames } from "@/data/coupleGamesData";
import { SITE_URL } from "@/lib/seo";

const LAST_MODIFIED = new Date("2026-12-12T00:00:00.000Z");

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

  const coreEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...primaryToolRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...secondaryRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...infoRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  const coupleGameEntries: MetadataRoute.Sitemap = coupleGames.map((game) => ({
    url: `${SITE_URL}/couple-games/${game.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...coreEntries, ...coupleGameEntries];
}
