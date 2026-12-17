import { site } from "@/config/site";
import { articles } from "@/data/articles";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/suplementos",
    "/marcas",
    "/guias",
    "/articulos",
    "/metodologia",
    "/descargo",
    "/buscar",
    ...categories.map((item) => `/suplementos/${item.slug}`),
    ...brands.map((item) => `/marcas/${item.slug}`),
    ...guides.map((item) => `/guias/${item.slug}`),
    ...articles.map((item) => `/articulos/${item.slug}`),
  ];

  return paths.map((path) => ({
    url: path === "" ? site.url : `${site.url}${path}`,
    lastModified: "2026-12-11",
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
