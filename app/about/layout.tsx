import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

const title = "About Rizz AI — Free AI Dating Wingman";
const description =
  "Learn about Rizz AI, a privacy-first AI dating assistant for pickup lines, chat replies, looksmaxing guides, and interactive couple games.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/about",
});

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Rizz AI",
  url: `${SITE_URL}/about`,
  description,
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
