import { ArticleCard } from "@/components/ArticleCard";
import { ListingPage } from "@/components/ListingPage";
import { getArticlesByKind } from "@/lib/content";
import { articlePath } from "@/lib/paths";
import { pageMetadata, withHome } from "@/lib/seo";

const title = "Noticias";
const description =
  "Borradores de notas editoriales. Ninguna está publicada como información verificada.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/noticias",
});

export default function Page() {
  const articles = getArticlesByKind("noticia");

  return (
    <ListingPage
      title={title}
      description={description}
      crumbs={withHome([{ label: "Noticias", href: "/noticias" }])}
    >
      {articles.length === 0 ? (
        <p className="text-muted">Todavía no hay noticias en esta sección.</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard
                variant="compact"
                href={articlePath(article.kind, article.slug)}
                title={article.title}
                description={article.description}
                date={article.date}
                kind={article.kind}
                placeholder={article.placeholder}
              />
            </li>
          ))}
        </ul>
      )}
    </ListingPage>
  );
}
