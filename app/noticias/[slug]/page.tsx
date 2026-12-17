import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryPage } from "@/components/EntryPage";
import { getArticle, getArticles, isHiddenFromIndex } from "@/lib/content";
import { articlePath } from "@/lib/paths";
import { pageMetadata, withHome } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getArticles()
    .filter((article) => article.kind === "noticia")
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.kind !== "noticia") {
    return pageMetadata({
      title: "Página no encontrada",
      description: "Ese enlace no está en la guía.",
      path: "/noticias",
      noindex: true,
    });
  }

  return pageMetadata({
    title: article.title,
    description: article.description,
    path: articlePath(article.kind, article.slug),
    noindex: isHiddenFromIndex(article),
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.kind !== "noticia") notFound();

  return (
    <EntryPage
      title={article.title}
      description={article.description}
      body={article.body}
      placeholder={article.placeholder}
      date={article.date}
      crumbs={withHome([
        { label: "Noticias", href: "/noticias" },
        {
          label: article.title,
          href: articlePath(article.kind, article.slug),
        },
      ])}
    />
  );
}
