import {
  ELEVOSTACK_BRAND,
  ELEVOSTACK_FAQS,
  ELEVOSTACK_SERVICES,
} from "@/data/elevostack";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://elevostack.com";

/**
 * Generates Schema.org JSON-LD graph for search engines and AI answer engines (AIO).
 * Every assertion matches visible on-page information without fabricated claims or metrics.
 */
export function getElevoStackJsonLd() {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: ELEVOSTACK_BRAND.name,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.svg`,
        },
        description: ELEVOSTACK_BRAND.description,
        slogan: ELEVOSTACK_BRAND.tagline,
        email: ELEVOSTACK_BRAND.email,
        telephone: ELEVOSTACK_BRAND.phone,
        knowsAbout: [
          "Custom Software Engineering",
          "Web Platforms and SaaS Development",
          "Next.js and React Architecture",
          "iOS and Android Mobile App Development",
          "AI Copilots and Business Workflow Automation",
          "UI/UX Product Design",
          "Cloud Infrastructure and API Integration",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: ELEVOSTACK_BRAND.email,
            telephone: ELEVOSTACK_BRAND.phone,
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: `${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline}`,
        description: ELEVOSTACK_BRAND.description,
        publisher: {
          "@id": organizationId,
        },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: SITE_URL,
        name: `${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline} | Software Engineering Studio`,
        description: ELEVOSTACK_BRAND.description,
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": organizationId,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/opengraph-image.png`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#services-list`,
        name: "ElevoStack Engineering Services",
        itemListElement: ELEVOSTACK_SERVICES.map((svc, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Service",
            name: svc.title,
            description: svc.summary,
            provider: {
              "@id": organizationId,
            },
            serviceType: svc.deliverables.join(", "),
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: ELEVOSTACK_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
