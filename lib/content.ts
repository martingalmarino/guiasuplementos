import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ZodType } from "zod";
import {
  articleSchema,
  brandSchema,
  categorySchema,
  guideSchema,
  pageSchema,
  type ArticleFrontmatter,
  type BrandFrontmatter,
  type CategoryFrontmatter,
  type Entry,
  type GuideFrontmatter,
  type PageFrontmatter,
} from "@/lib/schemas";

const CONTENT_ROOT = path.join(process.cwd(), "content");

function loadCollection<T>(dir: string, schema: ZodType<T>): Entry<T>[] {
  const folder = path.join(CONTENT_ROOT, dir);
  const files = fs
    .readdirSync(folder)
    .filter((file) => file.endsWith(".mdx"))
    .sort();

  const entries = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const filePath = path.join(folder, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = matter(raw);
    const result = schema.safeParse(parsed.data);

    if (!result.success) {
      const details = result.error.issues
        .map((issue) => `${issue.path.join(".") || "(raíz)"}: ${issue.message}`)
        .join("; ");
      throw new Error(`Frontmatter inválido en content/${dir}/${file}: ${details}`);
    }

    return {
      ...(result.data as Record<string, unknown>),
      slug,
      body: parsed.content.trim(),
    } as Entry<T>;
  });

  const slugs = new Set(entries.map((entry) => entry.slug));
  if (slugs.size !== entries.length) {
    throw new Error(`Hay slugs duplicados en content/${dir}.`);
  }

  return entries;
}

function byOrder<T extends { order: number }>(
  items: readonly Entry<T>[],
): Entry<T>[] {
  return [...items].sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug, "es"),
  );
}

const categoryEntries = loadCollection<CategoryFrontmatter>(
  "suplementos",
  categorySchema,
);
const articleEntries = loadCollection<ArticleFrontmatter>(
  "articulos",
  articleSchema,
);
const brandEntries = loadCollection<BrandFrontmatter>("marcas", brandSchema);
const guideEntries = loadCollection<GuideFrontmatter>("guias", guideSchema);
const pageEntries = loadCollection<PageFrontmatter>("paginas", pageSchema);

const categories = byOrder(categoryEntries);
const articles = byOrder(articleEntries);
const brands = byOrder(brandEntries);
const guides = byOrder(guideEntries);
const pages = [...pageEntries].sort((a, b) =>
  a.slug.localeCompare(b.slug, "es"),
);

function findBySlug<T>(items: Entry<T>[], slug: string) {
  return items.find((item) => item.slug === slug);
}

export function getCategories() {
  return categories;
}

export function getCategory(slug: string) {
  return findBySlug<CategoryFrontmatter>(categories, slug);
}

export function getArticles() {
  return articles;
}

export function getArticle(slug: string) {
  return findBySlug<ArticleFrontmatter>(articles, slug);
}

export function getArticlesByKind(kind: ArticleFrontmatter["kind"]) {
  return articles.filter((article) => article.kind === kind);
}

export function getHomeArticles() {
  const featured = articles.find((article) => article.featured) ?? articles[0];
  if (!featured) {
    throw new Error("Se necesita al menos un artículo de ejemplo para la home.");
  }
  const rest = articles.filter((article) => article.slug !== featured.slug).slice(0, 4);
  return { featured, rest };
}

export function getBrands() {
  return brands;
}

export function getBrand(slug: string) {
  return findBySlug<BrandFrontmatter>(brands, slug);
}

export function getGuides() {
  return guides;
}

export function getGuide(slug: string) {
  return findBySlug<GuideFrontmatter>(guides, slug);
}

export function getPages() {
  return pages;
}

export function getPage(slug: string) {
  return findBySlug<PageFrontmatter>(pages, slug);
}

export function isHiddenFromIndex(entry: { draft: boolean; placeholder: boolean }) {
  return entry.draft || entry.placeholder;
}
