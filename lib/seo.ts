import type { Metadata } from "next";

export const SITE_URL = "https://www.rizzai.space";
export const SITE_NAME = "Rizz AI";
export const TWITTER_CREATOR = "@Vijay_Jadav_7";

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Rizz AI — Free AI Dating Assistant, Pickup Lines & Couple Games",
};

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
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

/** Build consistent Next.js route metadata with canonical URL, Open Graph, and Twitter Card tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  noIndex = false,
  absoluteTitle = false,
  preserveTitleTemplate = false,
  omitDefaultOgImages = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const resolvedOgTitle = ogTitle ?? `${title} | ${SITE_NAME}`;
  const resolvedOgDescription = ogDescription ?? description;
  const resolvedOgImage = ogImage ?? (omitDefaultOgImages ? undefined : DEFAULT_OG_IMAGE);
  const resolvedTwitterImages = ogImage
    ? [ogImage.url]
    : omitDefaultOgImages
      ? undefined
      : ["/twitter-image"];

  const titleValue: Metadata["title"] = absoluteTitle
    ? { absolute: title }
    : preserveTitleTemplate
      ? { default: title, template: `%s | ${SITE_NAME}` }
      : title;

  return {
    title: titleValue,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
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
      locale: "en_US",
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

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/** Build Schema.org BreadcrumbList JSON-LD for a route hierarchy. */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

/** Escape `<` as `\u003c` before injecting JSON-LD inside dangerouslySetInnerHTML. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
