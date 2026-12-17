import { CategoryArticle } from "@/components/category-article";
import { DocumentLayout, SideLinks } from "@/components/document";
import { JsonLd } from "@/components/json-ld";
import { PageFallback } from "@/components/page-fallback";
import { site } from "@/config/site";
import { brands } from "@/data/brands";
import { categories, getCategory } from "@/data/categories";
import { categoryJsonLd } from "@/lib/category-jsonld";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Suplemento" };
  const path = `/suplementos/${category.slug}`;
  return {
    title: { absolute: category.seoTitle },
    description: category.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: path,
      locale: site.locale,
      siteName: site.name,
      type: "article",
    },
  };
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <CategoryScreen params={params} />
    </Suspense>
  );
}

async function CategoryScreen({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const relatedBrands = brands
    .filter((brand) => brand.categories.includes(category.slug))
    .sort((a, b) => a.name.localeCompare(b.name, "es"));

  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: "Suplementos", path: "/suplementos" },
    { name: category.name, path: `/suplementos/${category.slug}` },
  ];

  return (
    <DocumentLayout
      eyebrow="Suplementos"
      title={category.h1}
      lede={category.summary}
      crumbs={crumbs}
      breadcrumbSchema={false}
      aside={<SideLinks title="Seguir leyendo" links={category.aside} />}
    >
      <JsonLd data={categoryJsonLd(category, crumbs)} />
      <CategoryArticle category={category} brands={relatedBrands} />
    </DocumentLayout>
  );
}
