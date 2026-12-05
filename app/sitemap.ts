import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.rizzai.space";

  const routes = [
    "",
    "/pickup-line",
    "/looksmaxing",
    "/looksmaxing/tips",
    "/hot-or-not",
    "/roast-my-selfie",
    "/rate-my-crush",
    "/lovetest",
    "/lovelife",
    "/upload-screenshot",
    "/couple-games",
    "/firefun",
    "/fun-features",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ];

  return routes.map((route) => {
    let priority = 0.8;
    let changeFreq: "daily" | "weekly" | "monthly" = "weekly";

    if (route === "") {
      priority = 1.0;
      changeFreq = "daily";
    } else if (
      route === "/pickup-line" ||
      route === "/looksmaxing" ||
      route === "/hot-or-not" ||
      route === "/lovetest" ||
      route === "/couple-games" ||
      route === "/rate-my-crush" ||
      route === "/upload-screenshot"
    ) {
      priority = 0.95;
      changeFreq = "daily";
    }

    return {
      url: `${baseUrl}${route}`,
      changeFrequency: changeFreq,
      priority,
    };
  });
}
