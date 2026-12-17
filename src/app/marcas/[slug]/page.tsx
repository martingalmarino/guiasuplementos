import { DocumentLayout, SideLinks } from "@/components/document";
import { BrandMark } from "@/components/home/brand-grid";
import { PageFallback } from "@/components/page-fallback";
import { StructureNote } from "@/components/structure-note";
import { brands, getBrand } from "@/data/brands";
import { getCategory } from "@/data/categories";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return { title: "Marca" };
  return pageMetadata({
    title: brand.name,
    description: brand.summary,
    path: `/marcas/${brand.slug}`,
  });
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <BrandScreen params={params} />
    </Suspense>
  );
}

async function BrandScreen({ params }: Props) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const relatedGuides = guides.filter((guide) => brand.categories.includes(guide.categorySlug));

  return (
    <DocumentLayout
      eyebrow={brand.origin}
      title={brand.name}
      lede={brand.summary}
      crumbs={[
        { name: "Inicio", path: "/" },
        { name: "Marcas", path: "/marcas" },
        { name: brand.name, path: `/marcas/${brand.slug}` },
      ]}
      aside={
        <SideLinks
          title="Guías donde entra"
          links={
            relatedGuides.length > 0
                ? relatedGuides.map((guide) => ({
                  href: `/guias/${guide.slug}`,
                  label: guide.title,
                  detail: String(guide.year),
                }))
              : [{ href: "/guias", label: "Guías de compra en Mercado Libre", detail: "Edición 2027" }]
          }
        />
      }
    >
      <div className="flex items-center gap-4">
        <BrandMark brand={brand} framed />
        <p className="text-sm text-muted">{brand.focus}</p>
      </div>
      <div className="mt-8 space-y-4">
        {brand.body.map((paragraph) => (
          <p key={paragraph} className="text-[17px] leading-8 text-copy">
            {paragraph}
          </p>
        ))}
      </div>
      <section className="mt-10">
        <h2 className="scroll-mt-28 text-2xl font-bold tracking-tight text-ink">Categorías</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {brand.categories.map((slug) => {
            const category = getCategory(slug);
            if (!category) return null;
            return (
              <li key={slug}>
                <Link href={`/suplementos/${slug}`} className="inline-flex min-h-11 items-center rounded-sm bg-surface px-3 text-sm font-medium text-ink">
                  {category.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <div className="mt-10">
        <StructureNote />
      </div>
    </DocumentLayout>
  );
}
