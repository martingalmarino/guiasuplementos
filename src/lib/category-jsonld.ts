import { site } from "@/config/site";
import type { Category } from "@/data/types";

export function categoryJsonLd(
  category: Category,
  crumbs: { name: string; path: string }[],
) {
  const url = `${site.url}/suplementos/${category.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: category.h1,
      description: category.seoDescription,
      inLanguage: site.language,
      isPartOf: { "@id": `${site.url}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      about: { "@type": "Thing", name: category.about },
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
      mainEntity: category.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: stripCitations(item.answer),
        },
      })),
    },
  ];

  if (category.mercadoLibreCut) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#top3`,
      name: "Top 3 en Mercado Libre",
      itemListElement: category.mercadoLibreCut.picks.map((pick, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: pick.brand,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function stripCitations(text: string) {
  return text
    .replace(/\*\*/g, "")
    .replace(/(?<!\*)\*(?!\*)/g, "")
    .replace(/\s*\[\d+\]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}
