import { CheckList, DocumentLayout, Pill, Prose, SideLinks } from "@/components/document";
import { JsonLd } from "@/components/json-ld";
import { PageFallback } from "@/components/page-fallback";
import { AffiliateNotice, Ranking, sectionToc, TableOfContents } from "@/components/story";
import { getGuide, guides } from "@/data/guides";
import { formatDate } from "@/lib/format";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guía" };
  return pageMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guias/${guide.slug}`,
  });
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <GuideScreen params={params} />
    </Suspense>
  );
}

async function GuideScreen({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const path = `/guias/${guide.slug}`;

  return (
    <DocumentLayout
      eyebrow="Guía de compra"
      title={guide.title}
      lede={guide.excerpt}
      meta={
        <>
          <Pill>{guide.category}</Pill>
          <Pill tone="neutral">{guide.year}</Pill>
          <span className="text-sm text-copy">
            {formatDate(guide.updated)} · {guide.readingMinutes} min
          </span>
        </>
      }
      crumbs={[
        { name: "Inicio", path: "/" },
        { name: "Guías", path: "/guias" },
        { name: guide.category, path },
      ]}
      aside={
        <div className="space-y-4">
          <SideLinks
            title="Otras guías"
            links={guides
              .filter((item) => item.slug !== guide.slug)
              .map((item) => ({
                href: `/guias/${item.slug}`,
                label: item.category,
                detail: String(item.year),
              }))}
          />
          <SideLinks
            title="Ficha del suplemento"
            links={[{ href: `/suplementos/${guide.categorySlug}`, label: guide.category }]}
          />
        </div>
      }
    >
      <JsonLd
        data={articleJsonLd({
          path,
          title: guide.title,
          description: guide.excerpt,
          date: guide.updated,
        })}
      />
      <AffiliateNotice />
      <TableOfContents
        items={[
          ...sectionToc(guide.sections),
          { id: "ranking", label: "Ranking" },
          { id: "criterios", label: "Criterios del corte" },
          { id: "alertas", label: "Alertas" },
        ]}
      />
      <div className="mt-10">
        <Prose sections={guide.sections} />
      </div>
      <Ranking category={guide.category} categorySlug={guide.categorySlug} />
      <CheckList id="criterios" title="Criterios del corte" items={guide.criteria} />
      <CheckList id="alertas" title="Alertas" items={guide.watchouts} />
    </DocumentLayout>
  );
}
