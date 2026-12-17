import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryPage } from "@/components/EntryPage";
import { getBrand, getBrands, isHiddenFromIndex } from "@/lib/content";
import { pageMetadata, withHome } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBrands().map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) {
    return pageMetadata({
      title: "Página no encontrada",
      description: "Ese enlace no está en la guía.",
      path: "/marcas",
      noindex: true,
    });
  }

  return pageMetadata({
    title: brand.title,
    description: brand.description,
    path: `/marcas/${brand.slug}`,
    noindex: isHiddenFromIndex(brand),
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  return (
    <EntryPage
      title={brand.title}
      description={brand.description}
      body={brand.body}
      placeholder={brand.placeholder}
      date={brand.updated}
      crumbs={withHome([
        { label: "Marcas", href: "/marcas" },
        { label: brand.title, href: `/marcas/${brand.slug}` },
      ])}
    />
  );
}
