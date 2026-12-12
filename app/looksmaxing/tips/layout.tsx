import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "How to Glow Up & Looksmaxing Tips";
const description =
  "Browse 200+ practical glow-up tips for skincare, haircuts, grooming, jawline framing, posture, and style — free looksmaxing guide.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/looksmaxing/tips",
  keywords: [
    "how to glow up",
    "glow up tips",
    "looksmaxing guide",
    "skincare routine",
    "haircut tips",
    "psl scale",
  ],
  ogTitle: "How to Glow Up & 200+ Looksmaxing Tips | Rizz AI",
  ogImage: {
    url: "/images/rizz-looksmax-hero.png",
    width: 1024,
    height: 1024,
    alt: "Rizz AI Looksmaxing and Glow-Up Tips Guide",
  },
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Glow Up & Looksmaxing Tips — Complete Guide",
  description,
  url: `${SITE_URL}/looksmaxing/tips`,
  image: `${SITE_URL}/images/rizz-looksmax-hero.png`,
  datePublished: "2026-11-01",
  dateModified: "2026-12-12",
  author: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
  },
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Looksmaxing", path: "/looksmaxing" },
  { name: "200+ Tips", path: "/looksmaxing/tips" },
]);

export default function LooksmaxingTipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
