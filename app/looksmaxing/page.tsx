import { PageLayout } from "@/components/PageLayout";
import { LooksmaxPage } from "@/components/looksmaxing/LooksmaxPage";
import { LOOKSMAX_FAQS } from "@/lib/looksmaxing/content";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: LOOKSMAX_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.rizzai.space/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Looksmaxing",
      item: "https://www.rizzai.space/looksmaxing",
    },
  ],
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "RizzAI Looksmaxing",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  url: "https://www.rizzai.space/looksmaxing",
  description:
    "Free browser-based face profile with feature notes and practical looksmaxing tips. Photos are not uploaded for scoring.",
};

export default function LooksmaxingRoute() {
  return (
    <PageLayout variant="dark" darkBackground="#0A0A0B" fullWidth>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <LooksmaxPage />
    </PageLayout>
  );
}
