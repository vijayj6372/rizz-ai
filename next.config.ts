import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: false,

  /* ─── Image optimization ─── */
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000, // 1 year
    deviceSizes: [375, 414, 480, 768, 1080],
    imageSizes: [64, 128, 256],
  },

  /* ─── Performance & Security Headers ─── */
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/audio/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(opengraph-image|twitter-image)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  /* ─── SEO Redirects for removed or aliased routes ─── */
  async redirects() {
    return [
      /* ── Canonical domain: always https://www ── */
      {
        source: "/:path*",
        has: [{ type: "host", value: "rizzai.space" }],
        destination: "https://www.rizzai.space/:path*",
        permanent: true,
      },
      /* ── Removed / aliased routes ── */
      {
        source: "/games",
        destination: "/couple-games",
        permanent: true,
      },
      {
        source: "/games/:path*",
        destination: "/couple-games/:path*",
        permanent: true,
      },
      {
        source: "/funfire",
        destination: "/firefun",
        permanent: true,
      },
      /* ── Canonical couple-game alias redirects (avoid HTTP 200 duplicates) ── */
      { source: "/couple-games/would-you-rather", destination: "/couple-games/would-you-rather-for-couples", permanent: true },
      { source: "/couple-games/this-or-that", destination: "/couple-games/this-or-that-for-couples", permanent: true },
      { source: "/couple-games/truth-or-dare", destination: "/couple-games/truth-or-dare-for-couples", permanent: true },
      { source: "/couple-games/never-have-i-ever", destination: "/couple-games/never-have-i-ever-for-couples", permanent: true },
      { source: "/couple-games/conversation-starters", destination: "/couple-games/conversation-starters-for-couples", permanent: true },
      { source: "/couple-games/deep-questions", destination: "/couple-games/deep-questions-for-couples", permanent: true },
      { source: "/couple-games/pillow-talk", destination: "/couple-games/pillow-talk-questions-for-couples", permanent: true },
      { source: "/couple-games/36-questions-fall-in-love", destination: "/couple-games/36-questions-to-fall-in-love", permanent: true },
      { source: "/couple-games/funny-questions", destination: "/couple-games/funny-questions-for-couples", permanent: true },
      { source: "/couple-games/red-green-flags", destination: "/couple-games/red-flag-green-flag", permanent: true },
      { source: "/couple-games/romantic-questions", destination: "/couple-games/romantic-questions-for-couples", permanent: true },
      { source: "/couple-games/flirty-questions", destination: "/couple-games/flirty-questions-to-ask-a-girl", permanent: true },
      { source: "/couple-games/love-language-quiz", destination: "/couple-games/love-language-quiz-for-couples", permanent: true },
      { source: "/couple-games/long-distance-connect", destination: "/couple-games/long-distance-relationship-games", permanent: true },
      { source: "/couple-games/bucket-list", destination: "/couple-games/couple-bucket-list-ideas", permanent: true },
      { source: "/couple-games/relationship-check-in", destination: "/couple-games/relationship-check-in-questions", permanent: true },
    ];
  },
};

export default nextConfig;
