import { ArticleCard } from "@/components/ArticleCard";
import { ListingPage } from "@/components/ListingPage";
import { getArticlesByKind } from "@/lib/content";
import { articlePath } from "@/lib/paths";
import { pageMetadata, withHome } from "@/lib/seo";

const title = "Reseñas";
const description =
  "Plantillas de reseña. No evalúan productos ni marcas y no tienen puntaje.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/resenas",
});

export default function Page() {
  const articles = getArticlesByKind("resena");

  return (
    <ListingPage
      title={title}
      description={description}
      crumbs={withHome([{ label: "Reseñas", href: "/resenas" }])}
    >
      {articles.length === 0 ? (
        <p className="text-muted">Todavía no hay reseñas en esta sección.</p>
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
