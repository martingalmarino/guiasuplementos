import { site } from "@/config/site";
import type { Brand } from "@/data/types";

export function brandJsonLd(brand: Brand, crumbs: { name: string; path: string }[]) {
  const url = `${site.url}/marcas/${brand.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: brand.h1,
        description: brand.seoDescription,
        inLanguage: site.language,
        isPartOf: { "@id": `${site.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        about: {
          "@type": "Brand",
          "@id": `${url}#brand`,
          name: brand.name,
          url: brand.officialUrl,
          logo: `${site.url}${brand.logo}`,
          sameAs: brand.sameAs,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: `${site.url}${crumb.path}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: brand.faq.map((item) => ({
          "@type": "Question",
          name: plainText(item.question),
          acceptedAnswer: {
            "@type": "Answer",
            text: plainText(item.answer),
          },
        })),
      },
    ],
  };
}

function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/(?<!\*)\*(?!\*)/g, "")
    .replace(/\s*\[\d+\]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}
