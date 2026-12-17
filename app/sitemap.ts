import type { MetadataRoute } from "next";
import {
  getArticles,
  getBrands,
  getCategories,
  getGuides,
  getPages,
  isHiddenFromIndex,
} from "@/lib/content";
import { articlePath } from "@/lib/paths";
import { libraryPages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([
    "/",
    "/suplementos",
    "/noticias",
    "/resenas",
    "/marcas",
    "/guias-de-compra",
  ]);

  for (const category of getCategories()) {
    if (!isHiddenFromIndex(category)) paths.add(`/suplementos/${category.slug}`);
  }

  for (const article of getArticles()) {
    if (!isHiddenFromIndex(article)) {
      paths.add(articlePath(article.kind, article.slug));
    }
  }

  for (const brand of getBrands()) {
    if (!isHiddenFromIndex(brand)) paths.add(`/marcas/${brand.slug}`);
  }

  for (const guide of getGuides()) {
    if (!isHiddenFromIndex(guide)) paths.add(`/guias-de-compra/${guide.slug}`);
  }

  for (const page of getPages()) {
    if (isHiddenFromIndex(page)) continue;
    const known = libraryPages.find((item) => item.slug === page.slug);
    if (known) paths.add(known.href);
  }

  return Array.from(paths).map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
