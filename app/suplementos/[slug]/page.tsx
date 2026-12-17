import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryPage } from "@/components/EntryPage";
import { getCategories, getCategory, isHiddenFromIndex } from "@/lib/content";
import { pageMetadata, withHome } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) {
    return pageMetadata({
      title: "Página no encontrada",
      description: "Ese enlace no está en la guía.",
      path: "/suplementos",
      noindex: true,
    });
  }

  return pageMetadata({
    title: category.title,
    description: category.description,
    path: `/suplementos/${category.slug}`,
    noindex: isHiddenFromIndex(category),
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <EntryPage
      title={category.title}
      description={category.description}
      body={category.body}
      placeholder={category.placeholder}
      date={category.updated}
      crumbs={withHome([
        { label: "Suplementos", href: "/suplementos" },
        { label: category.title, href: `/suplementos/${category.slug}` },
      ])}
    />
  );
}
