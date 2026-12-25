import type { Metadata } from "next";
import { headers } from "next/headers";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  LOCALE_HEADER_NAME,
  getLanguageOption,
  localizePath,
  resolveLanguageCode,
  type LanguageCode,
} from "@/lib/i18n";
import { getMessages, type LocaleMessages } from "@/locales";

export const SITE_URL = "https://www.rizzai.space";
export const SITE_NAME = "Rizz AI";
export const TWITTER_CREATOR = "@Vijay_Jadav_7";

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Rizz AI — Free AI Dating Assistant, Pickup Lines & Couple Games",
};

export interface RequestLocaleInfo {
  locale: LanguageCode;
  hasUrlLocale: boolean;
}

/** Safely read active request locale injected by proxy.ts (safe during static build). */
export async function getRequestLocaleInfo(): Promise<RequestLocaleInfo> {
  try {
    const headerStore = await headers();
    const rawLocale = headerStore.get(LOCALE_HEADER_NAME);
    const hasUrlLocale = headerStore.get("x-rizz-url-locale") === "1";
    return {
      locale: resolveLanguageCode(rawLocale),
      hasUrlLocale,
    };
  } catch {
    return {
      locale: DEFAULT_LANGUAGE,
      hasUrlLocale: false,
    };
  }
}

export async function getRequestLocale(): Promise<LanguageCode> {
  const { locale } = await getRequestLocaleInfo();
  return locale;
}

export function buildAbsoluteLocalizedUrl(path: string, locale: LanguageCode): string {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const localized = localizePath(normalizedPath, locale);
  return `${SITE_URL}${localized}`;
}

export function buildHreflangAlternates(path: string): Record<string, string> {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const languages: Record<string, string> = {};
  for (const option of LANGUAGES) {
    languages[option.hreflang] = buildAbsoluteLocalizedUrl(normalizedPath, option.code);
  }
  languages["x-default"] = buildAbsoluteLocalizedUrl(normalizedPath, DEFAULT_LANGUAGE);
  return languages;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  locale?: LanguageCode;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  noIndex?: boolean;
  absoluteTitle?: boolean;
  preserveTitleTemplate?: boolean;
  omitDefaultOgImages?: boolean;
}

const BRAND_SUFFIX_RE = /\s*[|—–-]\s*Rizz\s*AI\s*$/i;

function stripTrailingBrandSuffix(value: string): string {
  return value.replace(BRAND_SUFFIX_RE, "").trim();
}

/** Build consistent Next.js route metadata with localized canonical URL, hreflang alternates, Open Graph, and Twitter tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  locale = DEFAULT_LANGUAGE,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  noIndex = false,
  absoluteTitle = false,
  preserveTitleTemplate = false,
  omitDefaultOgImages = false,
}: PageMetadataInput): Metadata {
  const resolvedLocale = resolveLanguageCode(locale);
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = buildAbsoluteLocalizedUrl(normalizedPath, resolvedLocale);

  // Prevent double brand suffixes (e.g. "Page | Rizz AI | Rizz AI") when the root layout template appends "| Rizz AI"
  const cleanTitle = absoluteTitle || preserveTitleTemplate ? title : stripTrailingBrandSuffix(title);
  const rawOgTitle = ogTitle ?? cleanTitle;
  const resolvedOgTitle = BRAND_SUFFIX_RE.test(rawOgTitle)
    ? rawOgTitle
    : absoluteTitle || preserveTitleTemplate
      ? rawOgTitle
      : `${stripTrailingBrandSuffix(rawOgTitle)} | ${SITE_NAME}`;

  const resolvedOgDescription = ogDescription ?? description;
  const resolvedOgImage = ogImage ?? (omitDefaultOgImages ? undefined : DEFAULT_OG_IMAGE);
  const resolvedTwitterImages = ogImage
    ? [ogImage.url]
    : omitDefaultOgImages
      ? undefined
      : ["/twitter-image"];

  const langOption = getLanguageOption(resolvedLocale);
  const alternateOgLocales = LANGUAGES.filter((l) => l.code !== resolvedLocale).map(
    (l) => l.ogLocale
  );

  const titleValue: Metadata["title"] = absoluteTitle
    ? { absolute: title }
    : preserveTitleTemplate
      ? { default: title, template: `%s | ${SITE_NAME}` }
      : cleanTitle;

  return {
    title: titleValue,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangAlternates(normalizedPath),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: langOption.ogLocale,
      alternateLocale: alternateOgLocales,
      type: "website",
      ...(resolvedOgImage ? { images: [resolvedOgImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      creator: TWITTER_CREATOR,
      ...(resolvedTwitterImages ? { images: resolvedTwitterImages } : {}),
    },
  };
}

export async function buildLocalizedRouteMetadata(
  routeKey: keyof LocaleMessages["seo"]["routes"],
  path: string,
  options?: Omit<Partial<PageMetadataInput>, "path" | "locale">
): Promise<Metadata> {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const entry = messages.seo.routes[routeKey];

  return buildPageMetadata({
    title: options?.title ?? entry.title,
    description: options?.description ?? entry.description,
    ogTitle: options?.ogTitle ?? entry.ogTitle ?? entry.title,
    keywords: options?.keywords ?? entry.keywords,
    path,
    locale,
    ogImage: options?.ogImage,
    noIndex: options?.noIndex,
    absoluteTitle: options?.absoluteTitle,
    preserveTitleTemplate: options?.preserveTitleTemplate,
    omitDefaultOgImages: options?.omitDefaultOgImages,
  });
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/** Build Schema.org BreadcrumbList JSON-LD for a route hierarchy. */
export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  locale: LanguageCode = DEFAULT_LANGUAGE
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildAbsoluteLocalizedUrl(item.path, locale),
    })),
  };
}

/** Escape `<` as `\u003c` before injecting JSON-LD inside dangerouslySetInnerHTML. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
