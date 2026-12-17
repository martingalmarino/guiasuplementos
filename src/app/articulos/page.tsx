import { ArticleThumb } from "@/components/article-media";
import { site } from "@/config/site";
import { articles } from "@/data/articles";
import { formatDate } from "@/lib/format";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Artículos sobre suplementos deportivos en Argentina";
const description =
  "Guías prácticas sobre dosis, etiquetas, tipos y evidencia de suplementos deportivos en Argentina, explicados con criterio.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/articulos" },
  openGraph: {
    title,
    description,
    url: "/articulos",
    locale: site.locale,
    siteName: site.name,
    type: "website",
  },
};

export default function ArticulosPage() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
      <p className="text-label font-medium uppercase tracking-label text-link">Redacción</p>
      <h1 className="mt-3 text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Artículos sobre suplementos deportivos</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-copy">
        Lecturas cortas para decidir mejor, tanto si ya suplementás como si estás ordenando los primeros meses de entrenamiento.
      </p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/articulos/${article.slug}`}
              className="group grid gap-4 py-6 sm:grid-cols-[16rem_minmax(0,1fr)] sm:items-center"
            >
              {article.image ? (
                <ArticleThumb image={article.image} sizes="(min-width: 640px) 16rem, calc(100vw - 2.5rem)" />
              ) : null}
              <span>
                <span className="text-label font-medium uppercase tracking-label text-link">{article.category}</span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink group-hover:text-link">{article.title}</h2>
                <p className="mt-2 max-w-2xl text-copy">{article.excerpt}</p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  <time dateTime={article.updated}>{formatDate(article.updated)}</time>
                  {" · "}
                  {article.readingMinutes} min
                  {article.image ? <span className="mt-1 block">{article.image.credit}</span> : null}
                </p>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
