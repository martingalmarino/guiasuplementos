import { BrandGrid } from "@/components/home/brand-grid";
import { CategoryGrid } from "@/components/home/category-grid";
import { GuideList } from "@/components/home/guide-list";
import { HomeHero } from "@/components/home/hero";
import { NewsGrid } from "@/components/home/news-grid";
import { site } from "@/config/site";
import { articles } from "@/data/articles";
import { featuredBrands } from "@/data/brands";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import type { Metadata } from "next";

const homeTitle = "Guías de suplementos deportivos en Argentina: elegí bien";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: site.description,
    url: "/",
    locale: site.locale,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: site.description,
  },
};

export default function HomePage() {
  const featured = articles.find((article) => article.featured);
  if (!featured) return null;
  const secondary = articles.filter((article) => article.slug !== featured.slug).slice(0, 4);

  return (
    <>
      <HomeHero />
      <CategoryGrid categories={categories} />
      <NewsGrid featured={featured} articles={secondary} />
      <BrandGrid brands={featuredBrands} />
      <GuideList guides={guides} />
    </>
  );
}
