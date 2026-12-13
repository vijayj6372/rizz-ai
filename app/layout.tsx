import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SoundListener } from "@/components/SoundListener";
import { LANGUAGES, getLanguageOption } from "@/lib/i18n";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CREATOR,
  getRequestLocale,
  getRequestLocaleInfo,
  serializeJsonLd,
} from "@/lib/seo";
import { getMessages } from "@/locales";
import "./globals.css";

const lilitaOne = localFont({
  src: "../public/fonts/LilitaOne-Regular.ttf",
  variable: "--font-lilita-one",
  display: "swap",
  preload: true,
  fallback: ["cursive"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const homeSeo = messages.seo.routes.home;
  const option = getLanguageOption(locale);
  const alternateLocales = LANGUAGES.filter((l) => l.code !== locale).map((l) => l.ogLocale);

  return {
    title: {
      default: homeSeo.title,
      template: `%s | ${SITE_NAME}`,
    },
    description: homeSeo.description,
    keywords: homeSeo.keywords ?? [
      "rizz ai",
      "ai dating assistant",
      "ai wingman",
      "pickup lines generator",
      "couple games online",
      "looksmaxing ai",
      "love compatibility test",
    ],
    authors: [{ name: "Rizz AI Team", url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    metadataBase: new URL(SITE_URL),
    icons: {
      icon: [
        { url: "/icon.png", sizes: "48x48", type: "image/png" },
        { url: "/icon.png", sizes: "96x96", type: "image/png" },
        { url: "/icon.png", sizes: "192x192", type: "image/png" },
        { url: "/icon.png", sizes: "512x512", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      title: homeSeo.title,
      description: homeSeo.description,
      url: SITE_URL,
      siteName: SITE_NAME,
      locale: option.ogLocale,
      alternateLocale: alternateLocales,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: homeSeo.title,
      description: homeSeo.description,
      creator: TWITTER_CREATOR,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "Dc3uCozuXOMGTsKUWOyzpX2VokIgnkfoSKsfRmg9I1U",
    },
    other: {
      "google-site-verification": "Dc3uCozuXOMGTsKUWOyzpX2VokIgnkfoSKsfRmg9I1U",
      "business-profile-verification": "kg1W5Nq1DbEyzUfbvUHqw238ux_5z_h8AQpJMkWQJuo",
      "apple-mobile-web-app-capable": "yes",
      "apple-mobile-web-app-status-bar-style": "default",
      "apple-mobile-web-app-title": SITE_NAME,
      "mobile-web-app-capable": "yes",
      "format-detection": "telephone=no",
    },
  };
}

/* ─── Viewport (mobile-first) ─── */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6766E",
  viewportFit: "cover",
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/icon.png`,
    width: 512,
    height: 512,
  },
  sameAs: ["https://x.com/Vijay_Jadav_7"],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { locale, hasUrlLocale } = await getRequestLocaleInfo();
  const messages = getMessages(locale);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ["RizzAI", "rizzai.space", "Rizz App"],
    url: SITE_URL,
    inLanguage: locale,
    description: messages.seo.routes.home.description,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <html lang={locale} className={lilitaOne.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LanguageProvider initialLanguage={locale} hasUrlLocale={hasUrlLocale}>
          <ThemeProvider>
            <ErrorBoundary>
              <SoundListener />
              {children}
            </ErrorBoundary>
          </ThemeProvider>
        </LanguageProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
        />
      </body>
    </html>
  );
}
