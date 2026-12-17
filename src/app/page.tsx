import { BrandGrid } from "@/components/home/brand-grid";
import { CategoryGrid } from "@/components/home/category-grid";
import { GuideList } from "@/components/home/guide-list";
import { NewsGrid } from "@/components/home/news-grid";
import { articles } from "@/data/articles";
import { featuredBrands } from "@/data/brands";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = articles.find((article) => article.featured);
  if (!featured) return null;
  const secondary = articles.filter((article) => article.slug !== featured.slug).slice(0, 4);

  return (
    <>
      <CategoryGrid categories={categories} />
      <NewsGrid featured={featured} articles={secondary} />
      <BrandGrid brands={featuredBrands} />
      <GuideList guides={guides} />
    </>
  );
}
