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
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Redacción</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Noticias y reseñas</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Lecturas cortas para decidir mejor, tanto si ya suplementás como si estás ordenando los primeros meses de entrenamiento.
      </p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/articulos/${article.slug}`} className="group block py-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">{article.category}</p>
              <h2 className="mt-2 font-serif text-2xl tracking-tight group-hover:text-forest">{article.title}</h2>
              <p className="mt-2 max-w-2xl text-ink-soft">{article.excerpt}</p>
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
