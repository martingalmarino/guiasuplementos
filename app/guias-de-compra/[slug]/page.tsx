import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryPage } from "@/components/EntryPage";
import { getGuide, getGuides, isHiddenFromIndex } from "@/lib/content";
import { pageMetadata, withHome } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) {
    return pageMetadata({
      title: "Página no encontrada",
      description: "Ese enlace no está en la guía.",
      path: "/guias-de-compra",
      noindex: true,
    });
  }

  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guias-de-compra/${guide.slug}`,
    noindex: isHiddenFromIndex(guide),
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <EntryPage
      title={guide.title}
      description={guide.description}
      body={guide.body}
      placeholder={guide.placeholder}
      date={guide.updated}
      crumbs={withHome([
        { label: "Guías de compra", href: "/guias-de-compra" },
        { label: guide.title, href: `/guias-de-compra/${guide.slug}` },
      ])}
    />
  );
}
