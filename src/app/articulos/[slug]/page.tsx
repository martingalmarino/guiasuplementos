import { ArticleBody } from "@/components/article-body";
import { ArticleHero } from "@/components/article-media";
import { DocumentLayout, Pill, SideLinks } from "@/components/document";
import { EditorialArt } from "@/components/editorial-art";
import { JsonLd } from "@/components/json-ld";
import { PageFallback } from "@/components/page-fallback";
import { AffiliateNotice } from "@/components/story";
import { articles, getArticle, relatedArticles } from "@/data/articles";
import { getCategory } from "@/data/categories";
import { guides } from "@/data/guides";
import { formatDate } from "@/lib/format";
import { articlePageMetadata, editorialArticleJsonLd } from "@/lib/seo";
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
  return articlePageMetadata(article);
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
  const category = getCategory(article.categorySlug);
  const relatedGuide = guides.find((guide) => guide.categorySlug === article.categorySlug);
  const related = relatedArticles(article);

  return (
    <DocumentLayout
      eyebrow="Nota"
      title={article.title}
      lede={article.excerpt}
      meta={
        <>
          <Pill>{article.category}</Pill>
          <span className="text-sm leading-6 text-muted">
            Publicado el <time dateTime={article.date}>{formatDate(article.date)}</time>
            {" · "}
            Actualizado el <time dateTime={article.updated}>{formatDate(article.updated)}</time>
            {" · "}
            {article.readingMinutes} min de lectura
          </span>
        </>
      }
      crumbs={[
        { name: "Inicio", path: "/" },
        { name: "Artículos", path: "/articulos" },
        { name: article.category, path: `/articulos/${article.slug}` },
      ]}
      aside={
        <SideLinks
          title="También"
          links={[
            {
              href: `/suplementos/${article.categorySlug}`,
              label: category?.h1 ?? article.category,
              detail: "Página del suplemento",
            },
            ...(relatedGuide
              ? [{ href: `/guias/${relatedGuide.slug}`, label: relatedGuide.title, detail: String(relatedGuide.year) }]
              : []),
          ]}
        />
      }
    >
      <JsonLd data={editorialArticleJsonLd(article)} />
      {article.image ? (
        <ArticleHero image={article.image} />
      ) : (
        <div className="relative mb-8 h-72 overflow-hidden rounded-md sm:h-96">
          <EditorialArt variant={article.art} />
        </div>
      )}
      <AffiliateNotice />
      <ArticleBody article={article} related={related} />
    </DocumentLayout>
  );
}
