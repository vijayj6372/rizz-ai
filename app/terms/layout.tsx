import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Read the Terms of Service for Rizz AI — fair usage guidelines, intellectual property rights, and user terms for our free AI dating assistant.",
  path: "/terms",
  keywords: ["terms of service", "rizz ai terms", "user agreement", "fair usage policy"],
});

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Terms of Service", path: "/terms" },
]);

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
