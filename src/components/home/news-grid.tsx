import { EditorialArt } from "@/components/editorial-art";
import type { Article } from "@/data/types";
import { formatDate, formatDateShort } from "@/lib/format";
import Link from "next/link";

export function NewsGrid({ featured, articles }: { featured: Article; articles: Article[] }) {
  return (
    <section className="border-t border-line" aria-labelledby="noticias-titulo">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Redacción</p>
        <h2 id="noticias-titulo" className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Noticias y reseñas
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
          Notas para quien ya suplementa y para quien recién ordena el entrenamiento. Sin ranking inventado.
        </p>
        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-2">
          <FeaturedCard article={featured} />
          <div className="grid h-full grid-cols-2 gap-3 sm:gap-4 lg:grid-rows-2">
            {articles.map((article) => (
              <SecondaryCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ article }: { article: Article }) {
  return (
    <article className="h-full">
      <Link
        href={`/articulos/${article.slug}`}
        className="group flex h-full min-h-[520px] flex-col overflow-hidden rounded-3xl border border-line bg-card motion-safe:transition hover:border-forest/30"
      >
        <div className="relative min-h-64 flex-1">
          <EditorialArt variant={article.art} />
        </div>
        <div className="p-6 sm:p-8">
          <Meta article={article} />
          <h3 className="mt-4 font-serif text-3xl leading-[1.12] tracking-tight text-ink group-hover:text-forest sm:text-4xl">
            {article.title}
          </h3>
          <p className="mt-3 max-w-xl text-base leading-7 text-ink-soft">{article.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}

function SecondaryCard({ article }: { article: Article }) {
  return (
    <article className="h-full">
      <Link
        href={`/articulos/${article.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card motion-safe:transition hover:border-forest/30"
      >
        <div className="relative h-28 sm:h-36">
          <EditorialArt variant={article.art} />
        </div>
        <div className="flex flex-1 flex-col p-3.5 sm:p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">{article.category}</p>
          <h3 className="mt-2 font-serif text-base leading-snug tracking-tight text-ink group-hover:text-forest sm:text-lg">
            {article.title}
          </h3>
          <p className="mt-auto pt-3 text-[11px] leading-4 text-muted">
            {formatDateShort(article.date)} · {article.readingMinutes} min
          </p>
        </div>
      </Link>
    </article>
  );
}

function Meta({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
      <span className="font-semibold uppercase tracking-[0.14em] text-forest">{article.category}</span>
      <span aria-hidden>·</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden>·</span>
      <span>{article.readingMinutes} min de lectura</span>
    </p>
  );
}
