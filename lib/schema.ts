import { SCHEMA_LANG, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** Де надаємо послуги: українська версія для України, англійська для Європи й Британії. */
const areaServed = (locale: Locale) =>
  locale === "en"
    ? [{ "@type": "Place", name: "Europe" }, { "@type": "Country", name: "United Kingdom" }]
    : { "@type": "Country", name: "Україна" };

type Crumb = { label: string; href?: string };

/** JSON-LD сторінки послуги: Service, BreadcrumbList і FAQPage в одному графі. */
export function servicePageJsonLd({
  name,
  description,
  path,
  crumbs,
  faq,
  priceFrom,
  locale = "uk",
}: {
  name: string;
  description: string;
  path: string;
  crumbs: Crumb[];
  faq: { q: string; a: string }[];
  priceFrom?: number;
  locale?: Locale;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        description,
        url,
        serviceType: name,
        inLanguage: SCHEMA_LANG[locale],
        areaServed: areaServed(locale),
        provider: { "@id": `${SITE_URL}/#organization` },
        ...(priceFrom
          ? { offers: { "@type": "AggregateOffer", lowPrice: priceFrom, priceCurrency: locale === "en" ? "EUR" : "USD", url } }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: `${SITE_URL}${c.href ?? path}`,
        })),
      },
      ...(faq.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}

export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
