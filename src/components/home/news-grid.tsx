import { EditorialArt } from "@/components/editorial-art";
import type { Article } from "@/data/types";
import { formatDate, formatDateShort } from "@/lib/format";
import Link from "next/link";

export function NewsGrid({ featured, articles }: { featured: Article; articles: Article[] }) {
  return (
    <section className="border-t border-line bg-surface" aria-labelledby="articulos-titulo">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-label font-medium uppercase tracking-label text-link">Guías de uso y consejos</p>
        <h2 id="articulos-titulo" className="mt-3 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline">
          Artículos para entender antes de comprar
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
          Cómo tomar cada suplemento, qué diferencias hay entre tipos y cuándo algo suma o sobra. Lecturas cortas, tanto si estás en tus primeros meses de entrenamiento como si ya suplementás hace tiempo.
        </p>
        <div className="mt-8 grid items-stretch gap-3 lg:grid-cols-2 lg:gap-4">
          <FeaturedCard article={featured} />
          <div className="grid h-full grid-cols-2 gap-3 lg:grid-rows-2 lg:gap-4">
            {articles.map((article) => (
              <SecondaryCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Link href="/articulos" className="inline-flex min-h-11 items-center text-sm font-medium text-link hover:underline">
            Ver todos los artículos
          </Link>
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
        className="group relative flex h-full min-h-[32rem] flex-col overflow-hidden rounded-tile"
      >
        <div className="absolute inset-0">
          <EditorialArt variant={article.art} />
        </div>
        <div className="relative mt-auto">
          <div className="h-16 bg-gradient-to-t from-footer to-transparent" aria-hidden />
          <div className="bg-footer px-5 pb-6 sm:px-6">
            <Badge>{article.category}</Badge>
            <h3 className="mt-3 text-2xl font-bold leading-snug text-on-footer sm:text-3xl">
              {article.title}
            </h3>
            <p className="mt-3 text-base leading-7 text-footer-muted">{article.excerpt}</p>
            <p className="mt-3 text-sm text-footer-muted">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              {" · "}
              {article.readingMinutes} min de lectura
            </p>
          </div>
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
        className="relative flex h-full min-h-72 flex-col overflow-hidden rounded-tile"
      >
        <div className="absolute inset-0">
          <EditorialArt variant={article.art} />
        </div>
        <div className="relative mt-auto">
          <div className="h-12 bg-gradient-to-t from-footer to-transparent" aria-hidden />
          <div className="bg-footer px-3.5 pb-4 sm:px-4">
            <Badge>{article.category}</Badge>
            <h3 className="mt-2 text-base font-bold leading-snug text-on-footer sm:text-lg">
              {article.title}
            </h3>
            <p className="mt-2 text-xs leading-4 text-footer-muted">
              <time dateTime={article.date}>{formatDateShort(article.date)}</time>
              {" · "}
              {article.readingMinutes} min
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}

function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-xs bg-badge px-2 py-1 text-label font-medium uppercase tracking-label text-on-badge">
      {children}
    </span>
  );
}
