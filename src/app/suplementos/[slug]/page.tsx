import { CheckList, DocumentLayout, Prose, SideLinks } from "@/components/document";
import { PageFallback } from "@/components/page-fallback";
import { articles } from "@/data/articles";
import { brands } from "@/data/brands";
import { categories, getCategory } from "@/data/categories";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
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
  return pageMetadata({
    title: category.name,
    description: category.summary,
    path: `/suplementos/${category.slug}`,
  });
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

  const relatedGuides = guides.filter((guide) => guide.categorySlug === category.slug);
  const relatedArticles = articles.filter((article) => article.categorySlug === category.slug);
  const relatedBrands = brands.filter((brand) => brand.categories.includes(category.slug));

  return (
    <DocumentLayout
      eyebrow="Suplementos"
      title={category.name}
      lede={category.summary}
      crumbs={[
        { name: "Inicio", path: "/" },
        { name: "Suplementos", path: "/suplementos" },
        { name: category.name, path: `/suplementos/${category.slug}` },
      ]}
      aside={
        <SideLinks
          title="Seguir leyendo"
          links={[
            ...relatedGuides.map((guide) => ({
              href: `/guias/${guide.slug}`,
              label: `Guía ${guide.year}`,
              detail: guide.category,
            })),
            ...relatedArticles.map((article) => ({
              href: `/articulos/${article.slug}`,
              label: article.title,
            })),
            { href: "/metodologia", label: "Cómo analizamos", detail: "Criterio de Mercado Libre" },
          ]}
        />
      }
    >
      <p className="text-[17px] leading-8 text-copy">{category.whoFor}</p>
      <CheckList title="Qué mirar" items={category.lookFor} />
      <CheckList title="Qué conviene evitar" items={category.avoid} />
      <Prose sections={category.sections} />
      {relatedBrands.length > 0 ? (
        <section className="mt-12">
          <h2 className="scroll-mt-28 text-2xl font-bold tracking-tight text-ink">Marcas en esta categoría</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedBrands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/marcas/${brand.slug}`}
                  className="block min-h-11 rounded-md border border-line bg-canvas px-4 py-3 hover:border-ink/15"
                >
                  <span className="block font-medium">{brand.name}</span>
                  <span className="mt-1 block text-sm text-muted">{brand.focus}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </DocumentLayout>
  );
}
