import { articles } from "@/data/articles";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "Noticias y reseñas",
  description:
    "Notas sobre creatina, proteína, ganadores de peso, pre-entrenos y vitaminas para entrenar en Argentina.",
  path: "/articulos",
});

export default function ArticulosPage() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
      <p className="text-label font-medium uppercase tracking-label text-link">Redacción</p>
      <h1 className="mt-3 text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Noticias y reseñas</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-copy">
        Lecturas cortas para decidir mejor, tanto si ya suplementás como si estás ordenando los primeros meses de entrenamiento.
      </p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/articulos/${article.slug}`} className="group block py-6">
              <p className="text-label font-medium uppercase tracking-label text-link">{article.category}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink group-hover:text-link">{article.title}</h2>
              <p className="mt-2 max-w-2xl text-copy">{article.excerpt}</p>
              <p className="mt-3 text-sm text-muted">
                {formatDate(article.date)} · {article.readingMinutes} min
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
