import { buildBreadcrumbJsonLd, buildPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description:
    "Learn how Rizz AI uses essential browser local storage and preferences to keep our free dating and couple tools fast without tracking.",
  path: "/cookies",
});

const breadcrumbSchema = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Cookie Policy", path: "/cookies" },
]);

export default function CookiesLayout({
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
