import { articles } from "@/data/articles";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import { fold } from "@/lib/format";

export type SearchItem = {
  type: "Suplemento" | "Marca" | "Guía" | "Nota";
  title: string;
  kicker: string;
  href: string;
  haystack: string;
};

export const searchItems: SearchItem[] = [
  ...categories.map((category) => ({
    type: "Suplemento" as const,
    title: category.name,
    kicker: category.subtitle,
    href: `/suplementos/${category.slug}`,
    haystack: fold(`${category.name} ${category.subtitle} ${category.summary}`),
  })),
  ...brands.map((brand) => ({
    type: "Marca" as const,
    title: brand.name,
    kicker: `${brand.origin} · ${brand.focus}`,
    href: `/marcas/${brand.slug}`,
    haystack: fold(`${brand.name} ${brand.origin} ${brand.focus} ${brand.summary}`),
  })),
  ...guides.map((guide) => ({
    type: "Guía" as const,
    title: guide.title,
    kicker: guide.showEditionYear === false ? guide.category : `${guide.category} · ${guide.year}`,
    href: `/guias/${guide.slug}`,
    haystack: fold(`${guide.title} ${guide.excerpt} ${guide.category}`),
  })),
  ...articles.map((article) => ({
    type: "Nota" as const,
    title: article.title,
    kicker: article.category,
    href: `/articulos/${article.slug}`,
    haystack: fold(`${article.title} ${article.excerpt} ${article.category}`),
  })),
];

export function searchContent(query: string) {
  const needle = fold(query.trim());
  if (!needle) return [];
  return searchItems.filter((item) => item.haystack.includes(needle));
}
