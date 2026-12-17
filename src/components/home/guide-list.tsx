import { site } from "@/config/site";
import type { Guide } from "@/data/types";
import Link from "next/link";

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
          className="group block border-b border-line py-8 last:border-b-0 sm:py-10"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-moss px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
              {guide.category}
            </span>
            <span className="rounded-full bg-clay-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-clay">
              {guide.year}
            </span>
          </div>
          <h3 className="mt-4 max-w-3xl font-serif text-[1.7rem] leading-tight tracking-tight text-ink group-hover:text-forest sm:text-4xl">
            {guide.title}
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">{guide.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-muted">{site.mercadoLibreLabel}</span>
            <span className="font-medium text-forest">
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
      <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Mercado Libre</p>
        <h2 id="guias-titulo" className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Guías de compra Mercado Libre
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
          Comparativas para comprar en Argentina con criterio. El ranking numerado entra cuando el corte de anuncios cierra.
        </p>
        <div className="mt-8">{list}</div>
      </div>
    </section>
  );
}
