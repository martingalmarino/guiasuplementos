import { ContentBlock } from "@/components/category-article";
import { BrandMark } from "@/components/home/brand-grid";
import { RichText } from "@/components/rich-text";
import { getCategory } from "@/data/categories";
import type { Brand } from "@/data/types";
import { headingId } from "@/lib/format";
import Link from "next/link";

const h2Class =
  "scroll-mt-28 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline";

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
        <ul className="mt-4">
          {brand.related.map((item) => (
            <li key={`${item.href ?? "texto"}-${item.label}`}>
              {item.href ? (
                <Link href={item.href} className="flex min-h-11 items-center text-base text-link hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span className="flex min-h-11 items-center text-base text-copy">{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12 border-t border-line pt-8">
        <h2 id={sourcesId} className="scroll-mt-28 text-xl font-bold text-ink">
          Fuentes
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 [overflow-wrap:anywhere] text-copy">
          {brand.sources.map((source) => (
            <li key={source} className="pl-1">
              <RichText text={source} />
            </li>
          ))}
        </ol>
      </section>
    </div>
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
