import { site } from "@/config/site";
import type { CategorySlug } from "@/data/types";
import { headingId } from "@/lib/format";
import { mercadoLibreSearch } from "@/lib/mercadolibre";

const PENDING = [
  { position: 1 },
  { position: 2 },
  { position: 3 },
] as const;

export function AffiliateNotice({ notice }: { notice?: string }) {
  return (
    <aside className="rounded-tile border border-ml bg-ml-soft px-4 py-4 text-ml-ink" aria-label="Aviso de afiliados">
      <p className="text-label font-medium uppercase tracking-label">Aviso de afiliados · Mercado Libre</p>
      <p className="mt-2 text-sm leading-6">{notice ?? site.affiliateNotice}</p>
    </aside>
  );
}

export function TableOfContents({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  return (
    <nav aria-label="Tabla de contenidos" className="mt-6 rounded-md border border-line bg-surface p-4">
      <h2 className="text-sm font-bold text-ink">Contenido</h2>
      <ol className="mt-1">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="flex min-h-11 items-center text-sm text-link hover:underline">
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function sectionToc(sections: { heading: string }[]) {
  return sections.map((section) => ({ id: headingId(section.heading), label: section.heading }));
}

export function Ranking({ category, categorySlug }: { category: string; categorySlug: CategorySlug }) {
  const href = mercadoLibreSearch(categorySlug);

  return (
    <section className="mt-12" aria-labelledby="ranking">
      <h2 id="ranking" className="scroll-mt-28 text-2xl font-bold tracking-tight text-ink">
        Ranking
      </h2>
      <p className="mt-4 text-base leading-7 text-copy">
        El puesto, el producto, el precio y el puntaje de {category.toLowerCase()} se completan cuando cierra el corte de anuncios. Lo que sigue es la plantilla, con cada dato marcado como pendiente.
      </p>

      <div className="mt-6 space-y-3 md:hidden">
        {PENDING.map((slot) => (
          <article key={slot.position} className="rounded-md border border-line bg-canvas p-4">
            <p className="text-label font-medium uppercase tracking-label text-muted">Puesto {slot.position}</p>
            <h3 className="mt-2 text-lg font-bold text-ink">Producto pendiente de corte</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <CardField term="Formato" value="Formato pendiente" />
              <CardField term="Precio" value="Precio pendiente" />
              <CardField term="Puntaje" value="Puntaje pendiente" />
              <CardField term="Nota" value="Sin valoración publicada" />
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-6 hidden overflow-x-auto rounded-md border border-line md:block">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="border-b border-line bg-surface px-4 py-3 text-left text-sm font-medium text-ink">
            Resumen del ranking de {category}. Ningún precio ni puntaje está publicado.
          </caption>
          <thead>
            <tr className="border-b border-line text-ink">
              <th scope="col" className="px-4 py-3 font-bold">Puesto</th>
              <th scope="col" className="px-4 py-3 font-bold">Producto</th>
              <th scope="col" className="px-4 py-3 font-bold">Formato</th>
              <th scope="col" className="px-4 py-3 font-bold">Precio</th>
              <th scope="col" className="px-4 py-3 font-bold">Puntaje</th>
              <th scope="col" className="px-4 py-3 font-bold">Nota</th>
            </tr>
          </thead>
          <tbody>
            {PENDING.map((slot) => (
              <tr key={slot.position} className="border-b border-line last:border-b-0">
                <th scope="row" className="px-4 py-3 font-medium text-ink">{slot.position}</th>
                <td className="px-4 py-3 text-copy">Producto pendiente de corte</td>
                <td className="px-4 py-3 text-copy">Formato pendiente</td>
                <td className="px-4 py-3"><Pending label="Precio pendiente" /></td>
                <td className="px-4 py-3"><Pending label="Puntaje pendiente" /></td>
                <td className="px-4 py-3 text-muted">Sin valoración publicada</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 space-y-4">
        {PENDING.map((slot) => (
          <article key={`ficha-${slot.position}`} className="rounded-md border border-line bg-canvas p-5 shadow-[0_1px_2px_rgba(17,17,17,0.06)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-xs bg-badge px-2.5 py-1 text-label font-medium uppercase tracking-label text-on-badge">
                Pendiente
              </span>
              <span className="text-sm text-muted">Puesto {slot.position}</span>
            </div>
            <h3 className="mt-3 text-xl font-bold text-ink">Producto pendiente de corte</h3>
            <p className="mt-2 text-base leading-7 text-copy">
              Este lugar queda reservado para la ficha del anuncio. No hay marca, precio ni puntaje hasta que el corte cierre.
            </p>
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
              <CardField term="Precio" value="Precio pendiente" />
              <CardField term="Puntaje" value="Puntaje pendiente" />
              <CardField term="Formato" value="Formato pendiente" />
            </dl>
            <div className="mt-5">
              <a
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover sm:w-auto"
              >
                Ver en Mercado Libre
                <span className="sr-only">
                  {`: búsqueda de ${category}, el anuncio del puesto ${slot.position} sigue pendiente`}
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Pending({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-xs bg-surface px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted">
      {label}
    </span>
  );
}

function CardField({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 sm:block">
      <dt className="text-muted">{term}</dt>
      <dd className="font-medium text-ink">{value}</dd>
    </div>
  );
}
