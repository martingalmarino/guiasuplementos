import { BrandArticle } from "@/components/brand-article";
import { DocumentLayout, SideLinks } from "@/components/document";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/config/site";
import { brands, getBrand } from "@/data/brands";
import { guides } from "@/data/guides";
import { brandJsonLd } from "@/lib/brand-jsonld";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return { title: "Marca" };
  const path = `/marcas/${brand.slug}`;
  return {
    title: { absolute: brand.seoTitle },
    description: brand.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: brand.seoTitle,
      description: brand.seoDescription,
      url: path,
      locale: site.locale,
      siteName: site.name,
      type: "article",
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const relatedGuides = guides.filter((guide) => brand.categories.includes(guide.categorySlug));
  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: "Marcas", path: "/marcas" },
    { name: brand.name, path: `/marcas/${brand.slug}` },
  ];

  return (
    <DocumentLayout
      eyebrow={brand.origin}
      title={brand.h1}
      lede={brand.summary}
      crumbs={crumbs}
      breadcrumbSchema={false}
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
      <JsonLd data={brandJsonLd(brand, crumbs)} />
      <BrandArticle brand={brand} />
    </DocumentLayout>
  );
}
