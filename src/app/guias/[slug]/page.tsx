import { ArticleHero } from "@/components/article-media";
import { CreatineGuideBody } from "@/components/creatine-guide";
import { CheckList, DocumentLayout, Pill, Prose, SideLinks } from "@/components/document";
import { JsonLd } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { AffiliateNotice, Ranking, sectionToc, TableOfContents } from "@/components/story";
import { getGuide, guides } from "@/data/guides";
import type { Guide } from "@/data/types";
import { formatDate } from "@/lib/format";
import { CREATINE_GUIDE_SLUG, creatineGuideDoc, creatineGuideJsonLd } from "@/lib/creatine-guide-doc";
import { articleJsonLd, pageMetadata, publishedGuideMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guía" };
  if (
    guide.slug === CREATINE_GUIDE_SLUG &&
    guide.seoTitle &&
    guide.seoDescription &&
    guide.image
  ) {
    return publishedGuideMetadata({
      slug: guide.slug,
      seoTitle: guide.seoTitle,
      seoDescription: guide.seoDescription,
      updated: guide.updated,
      category: guide.category,
      image: guide.image,
    });
  }
  return pageMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guias/${guide.slug}`,
  });
}

export default function Page({ params }: Props) {
  return <GuideScreen params={params} />;
}

async function GuideScreen({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const path = `/guias/${guide.slug}`;
  const published = guide.slug === CREATINE_GUIDE_SLUG && guide.image;

  const crumbs = published
    ? [
        { name: "Inicio", path: "/" },
        { name: "Guías", path: "/guias" },
        { name: "Creatinas", path },
      ]
    : [
        { name: "Inicio", path: "/" },
        { name: "Guías", path: "/guias" },
        { name: guide.category, path },
      ];

  return (
    <DocumentLayout
      eyebrow="Guía de compra"
      title={guide.title}
      lede={published ? undefined : guide.excerpt}
      breadcrumbSchema={!published}
      meta={
        published ? (
          <div className="w-full">
            <Pill>{guide.category}</Pill>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
              <RichText text={creatineGuideDoc.byline} />
            </p>
          </div>
        ) : (
          <>
            <Pill>{guide.category}</Pill>
            <Pill tone="neutral">{guide.year}</Pill>
            <span className="text-sm text-copy">
              {formatDate(guide.updated)} · {guide.readingMinutes} min
            </span>
          </>
        )
      }
      crumbs={crumbs}
      aside={published ? undefined : <GuideAside guide={guide} />}
    >
      {published && guide.image ? (
        <>
          <JsonLd data={creatineGuideJsonLd(guide, crumbs)} />
          <CreatineGuideBody
            doc={creatineGuideDoc}
            lead={<ArticleHero image={guide.image} />}
            renderAside={() => <GuideAside guide={guide} />}
          />
        </>
      ) : (
        <>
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
        </>
      )}
    </DocumentLayout>
  );
}

function GuideAside({ guide }: { guide: Guide }) {
  return (
    <div className="space-y-4">
      <SideLinks
        title="Otras guías"
        links={guides
          .filter((item) => item.slug !== guide.slug)
          .map((item) => ({
            href: `/guias/${item.slug}`,
            label: item.title,
            detail: item.showEditionYear === false ? item.category : String(item.year),
          }))}
      />
      <SideLinks
        title="Ficha del suplemento"
        links={[{ href: `/suplementos/${guide.categorySlug}`, label: guide.category }]}
      />
    </div>
  );
}
