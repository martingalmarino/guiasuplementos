import { site } from "@/config/site";
import { articles } from "@/data/articles";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import type { CategorySlug } from "@/data/types";
import type { MetadataRoute } from "next";

/**
 * `lastModified` sale de la fecha editorial, no de una constante.
 *
 * - Guía: `guide.updated`.
 * - Artículo: `article.updated` (la reescritura editorial; si no hay, `article.date`).
 * - `/guias` y `/articulos`: la más reciente de ese conjunto.
 * - Pilar `/suplementos/[slug]`: la más reciente entre guías y artículos de esa categoría.
 * - `/suplementos` y la home: la más reciente de todo ese contenido, porque esas páginas lo listan.
 * - Ficha de marca: la más reciente entre guías y artículos de sus categorías.
 * - `/marcas`: la más reciente de esas fichas.
 * - `/metodologia` y `/descargo`: no tienen fecha de contenido, así que no llevan `lastModified`.
 *
 * `/buscar` no entra: es una página de resultados internos con `noindex`.
 */
function latest(dates: Array<string | undefined>): string | undefined {
  let max: string | undefined;
  for (const date of dates) {
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    if (!max || date > max) max = date;
  }
  return max;
}

function articleModified(article: { date: string; updated?: string }) {
  return article.updated ?? article.date;
}

function datesForCategory(slug: CategorySlug) {
  return latest([
    ...guides.filter((guide) => guide.categorySlug === slug).map((guide) => guide.updated),
    ...articles.filter((article) => article.categorySlug === slug).map((article) => articleModified(article)),
  ]);
}

const contentDates = latest([
  ...guides.map((guide) => guide.updated),
  ...articles.map((article) => articleModified(article)),
]);

type Entry = {
  path: string;
  lastModified?: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
};

function entry(
  path: string,
  lastModified: string | undefined,
  priority = 0.7,
  changeFrequency: Entry["changeFrequency"] = "monthly",
): Entry {
  return { path, lastModified, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const brandDates = brands.map((brand) =>
    latest(brand.categories.map((slug) => datesForCategory(slug))),
  );

  const entries: Entry[] = [
    entry("", contentDates, 1, "weekly"),
    entry("/suplementos", contentDates),
    entry("/marcas", latest(brandDates)),
    entry("/guias", latest(guides.map((guide) => guide.updated))),
    entry("/articulos", latest(articles.map((article) => articleModified(article)))),
    entry("/metodologia", undefined),
    entry("/descargo", undefined),
    ...categories.map((category) => entry(`/suplementos/${category.slug}`, datesForCategory(category.slug))),
    ...brands.map((brand, index) => entry(`/marcas/${brand.slug}`, brandDates[index])),
    ...guides.map((guide) => entry(`/guias/${guide.slug}`, guide.updated)),
    ...articles.map((article) => entry(`/articulos/${article.slug}`, articleModified(article))),
  ];

  return entries.map((item) => {
    const row: MetadataRoute.Sitemap[number] = {
      url: item.path === "" ? site.url : `${site.url}${item.path}`,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    };
    if (item.lastModified) row.lastModified = item.lastModified;
    return row;
  });
}
