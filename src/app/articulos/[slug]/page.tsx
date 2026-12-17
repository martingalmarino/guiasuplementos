import { DocumentLayout, Pill, Prose, SideLinks } from "@/components/document";
import { EditorialArt } from "@/components/editorial-art";
import { AffiliateNotice, sectionToc, TableOfContents } from "@/components/story";
import { JsonLd } from "@/components/json-ld";
import { PageFallback } from "@/components/page-fallback";
import { articles, getArticle } from "@/data/articles";
import { guides } from "@/data/guides";
import { formatDate } from "@/lib/format";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Nota" };
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/articulos/${article.slug}`,
  });
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <ArticleScreen params={params} />
    </Suspense>
  );
}

async function ArticleScreen({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const path = `/articulos/${article.slug}`;
  const relatedGuide = guides.find((guide) => guide.categorySlug === article.categorySlug);
  const more = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <DocumentLayout
      eyebrow="Nota"
      title={article.title}
      lede={article.excerpt}
      meta={
        <>
          <Pill>{article.category}</Pill>
          <span className="text-sm text-copy">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            {" · "}
            {article.readingMinutes} min de lectura
          </span>
        </>
      }
      crumbs={[
        { name: "Inicio", path: "/" },
        { name: "Artículos", path: "/articulos" },
        { name: article.category, path },
      ]}
      aside={
        <SideLinks
          title="También"
          links={[
            ...(relatedGuide
              ? [{ href: `/guias/${relatedGuide.slug}`, label: `Guía de ${relatedGuide.category}`, detail: String(relatedGuide.year) }]
              : []),
            { href: `/suplementos/${article.categorySlug}`, label: article.category, detail: "Ficha del suplemento" },
            ...more.map((item) => ({ href: `/articulos/${item.slug}`, label: item.title })),
          ]}
        />
      }
    >
      <JsonLd
        data={articleJsonLd({
          path,
          title: article.title,
          description: article.excerpt,
          date: article.date,
        })}
      />
      <div className="relative mb-8 h-72 overflow-hidden rounded-md sm:h-96">
        <EditorialArt variant={article.art} />
      </div>
      <AffiliateNotice />
      <TableOfContents items={sectionToc(article.sections)} />
      <div className="mt-10">
        <Prose sections={article.sections} />
      </div>
    </DocumentLayout>
  );
}
