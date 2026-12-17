import { ContentBlock } from "@/components/category-article";
import { BrandMark } from "@/components/home/brand-grid";
import { RichText } from "@/components/rich-text";
import { getCategory } from "@/data/categories";
import { guides } from "@/data/guides";
import type { Brand } from "@/data/types";
import { headingId } from "@/lib/format";
import Link from "next/link";

const h2Class =
  "scroll-mt-28 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline";

/** Tope uniforme de «Seguir leyendo» en todas las fichas de marca. */
const RELATED_READING_LIMIT = 4;

const relatedCardClass =
  "flex h-full min-h-11 flex-col justify-center rounded-md border border-line bg-canvas px-4 py-3 shadow-[0_1px_2px_rgba(17,17,17,0.06)] transition-colors duration-150 ease-out hover:border-ink/15 hover:bg-surface motion-reduce:transition-none";

export function BrandArticle({ brand }: { brand: Brand }) {
  const sectionIds = uniqueHeadingIds(brand.sections.map((section) => section.heading));
  const faqId = headingId(brand.faqHeading);
  const relatedId = headingId("Seguir leyendo");
  const sourcesId = headingId("Fuentes");
  const toc = [
    ...brand.sections.map((section, index) => ({ id: sectionIds[index]!, label: section.heading })),
    { id: faqId, label: brand.faqHeading },
    { id: relatedId, label: "Seguir leyendo" },
    { id: sourcesId, label: "Fuentes" },
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <BrandMark brand={brand} framed alt={`Logo de ${brand.name}`} />
        <div>
          <p className="text-sm leading-6 text-copy">{brand.focus}</p>
          {brand.importer ? (
            <p className="mt-2 text-sm leading-6 text-copy">
              <RichText text={brand.importer} />
            </p>
          ) : null}
        </div>
      </div>
      <nav aria-label="Categorías" className="mt-6">
        <p className="text-label font-medium uppercase tracking-label text-muted">Categorías</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {brand.categories.map((slug) => {
            const category = getCategory(slug);
            if (!category) return null;
            return (
              <li key={slug}>
                <Link
                  href={`/suplementos/${slug}`}
                  className="inline-flex min-h-11 items-center rounded-sm bg-surface px-3 text-sm font-medium text-ink"
                >
                  {category.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <aside className="mt-8 rounded-tile border border-line bg-surface px-4 py-4" aria-label="En resumen">
        <p className="text-label font-medium uppercase tracking-label text-link">En resumen</p>
        <p className="mt-2 text-base leading-relaxed text-copy">{brand.answer}</p>
      </aside>
      <nav aria-label="Tabla de contenidos" className="mt-6 rounded-md border border-line bg-surface p-4">
        <p className="text-sm font-bold text-ink">Contenido</p>
        <ol className="mt-1">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="flex min-h-11 items-center text-sm text-link hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {brand.sections.map((section, index) => (
        <section key={section.heading} className="mt-12">
          <h2 id={sectionIds[index]} className={h2Class}>
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4">
            {section.blocks.map((block, blockIndex) => (
              <ContentBlock key={`${section.heading}-${blockIndex}`} block={block} />
            ))}
          </div>
        </section>
      ))}
      <section className="mt-12">
        <h2 id={faqId} className={h2Class}>
          {brand.faqHeading}
        </h2>
        <div className="mt-6 space-y-8">
          {brand.faq.map((item) => (
            <div key={item.question}>
              <h3 className="text-title font-bold leading-title text-ink">{item.question}</h3>
              <p className="mt-2 text-base leading-relaxed text-copy">
                <RichText text={item.answer} />
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-12">
        <h2 id={relatedId} className={h2Class}>
          Seguir leyendo
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {relatedReading(brand).map((item) => (
            <li key={item.href} className="h-full">
              <Link href={item.href} className={relatedCardClass}>
                <span className="text-label font-medium uppercase tracking-label text-link">{item.kind}</span>
                <span className="mt-1 text-base font-medium leading-6 text-ink">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12 border-t border-line pt-8">
        <details className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm px-2 py-1 -mx-2 transition-colors duration-150 ease-out hover:bg-surface motion-reduce:transition-none [&::-webkit-details-marker]:hidden [&::marker]:content-none">
            <h2 id={sourcesId} className="scroll-mt-28 text-xl font-bold leading-snug text-ink">
              Fuentes consultadas ({brand.sources.length})
            </h2>
            <SourcesChevron />
          </summary>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 [overflow-wrap:anywhere] text-copy">
            {brand.sources.map((source) => (
              <li key={source} className="pl-1">
                <RichText text={source} />
              </li>
            ))}
          </ol>
        </details>
      </section>
    </div>
  );
}

type RelatedKind = "Guía" | "Categoría" | "Artículo";

/**
 * Hasta `RELATED_READING_LIMIT` enlaces, en el orden de `brand.related`.
 * Adelante quedan el pilar y la guía de la categoría principal (el primer
 * slug de `categories`), en el orden en que ya figuran. Después, el resto
 * de guías, categorías y artículos. Los ítems sin href y las páginas de
 * navegación no ocupan una tarjeta.
 */
function relatedReading(brand: Brand) {
  const primary = brand.categories[0];
  const pillarHref = primary ? `/suplementos/${primary}` : undefined;
  const guide = primary ? guides.find((item) => item.categorySlug === primary) : undefined;
  const guideHref = guide ? `/guias/${guide.slug}` : undefined;
  const lead = new Set([pillarHref, guideHref].filter((href): href is string => Boolean(href)));

  const cards = brand.related.flatMap((item) => {
    if (!item.href) return [];
    const kind = relatedKind(item.href);
    if (!kind) return [];
    return [{ href: item.href, label: item.label, kind }];
  });

  const first = cards.filter((item) => lead.has(item.href));
  const rest = cards.filter((item) => !lead.has(item.href));
  return [...first, ...rest].slice(0, RELATED_READING_LIMIT);
}

function relatedKind(href: string): RelatedKind | null {
  if (href.startsWith("/guias/")) return "Guía";
  if (href.startsWith("/suplementos/")) return "Categoría";
  if (href.startsWith("/articulos/")) return "Artículo";
  return null;
}

function SourcesChevron() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-5 shrink-0 text-muted transition-transform duration-150 ease-out group-open:rotate-180 motion-reduce:transition-none"
      aria-hidden="true"
    >
      <path
        d="M5 7.5 10 12.5 15 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function uniqueHeadingIds(headings: string[]) {
  const seen = new Map<string, number>();
  return headings.map((heading) => {
    const base = headingId(heading);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  });
}
