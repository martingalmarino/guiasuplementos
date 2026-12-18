import { site } from "@/config/site";
import type { Guide } from "@/data/types";
import { formatDateNumeric } from "@/lib/format";
import Link from "next/link";

function mercadoLibreChip(surveyedAt?: string) {
  if (!surveyedAt) return site.mercadoLibreLabel;
  return `Relevado en Mercado Libre el ${formatDateNumeric(surveyedAt)}`;
}

export function GuideList({
  guides,
  heading = true,
}: {
  guides: Guide[];
  heading?: boolean;
}) {
  const list = (
    <div className="border-y border-line">
      {guides.map((guide) => (
        <Link
          key={guide.slug}
          href={`/guias/${guide.slug}`}
          className="group block border-b border-line py-6 last:border-b-0 sm:py-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-xs bg-badge px-2.5 py-1 text-label font-medium uppercase tracking-label text-on-badge">
              {guide.category}
            </span>
            {guide.showEditionYear === false ? null : (
              <span className="inline-flex items-center rounded-xs bg-surface px-2.5 py-1 text-label font-medium uppercase tracking-label text-ink">
                {guide.year}
              </span>
            )}
          </div>
          <h3 className="mt-3 max-w-3xl text-2xl font-bold leading-tight text-ink group-hover:text-link sm:text-3xl">
            {guide.title}
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-copy">{guide.excerpt}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="inline-flex items-center rounded-xs bg-ml px-2.5 py-1 text-label font-medium text-ml-ink">
              {mercadoLibreChip(guide.surveyedAt)}
            </span>
            <span className="inline-flex min-h-11 items-center font-medium text-link">
              Leer la guía <span aria-hidden>→</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );

  if (!heading) return list;

  return (
    <section id="guias" className="border-t border-line" aria-labelledby="guias-titulo">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-label font-medium uppercase tracking-label text-link">Mercado Libre</p>
        <h2 id="guias-titulo" className="mt-3 max-w-3xl text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline">
          Guías de compra en Mercado Libre Argentina
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
          Comparativas por categoría para comprar en Argentina: qué mirar en la dosis, cómo calcular el precio por gramo o por porción y qué revisar del vendedor. Cuando el relevamiento de una categoría cierra, la guía publica la comparación con precios. Las demás dejan el criterio para elegir.
        </p>
        <div className="mt-8">{list}</div>
        <div className="mt-4 flex justify-end">
          <Link href="/guias" className="inline-flex min-h-11 items-center text-sm font-medium text-link hover:underline">
            Ver todas las guías de compra en Mercado Libre
          </Link>
        </div>
      </div>
    </section>
  );
}
