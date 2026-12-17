import { RichText } from "@/components/rich-text";
import type { Brand, Category, InlineBlock, MercadoLibreCut } from "@/data/types";
import { formatDateNumeric, headingId } from "@/lib/format";
import Link from "next/link";

const h2Class =
  "scroll-mt-28 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline";
const h3Class = "scroll-mt-28 mt-8 text-title font-bold leading-title text-ink";

export function CategoryArticle({
  category,
  brands,
}: {
  category: Category;
  brands: Brand[];
}) {
  const sectionIds = uniqueHeadingIds(category.body.map((section) => section.heading));
  const brandsId = uniqueHeadingIds([...category.body.map((section) => section.heading), category.brandsHeading]).at(-1)!;
  const faqId = headingId(category.faqHeading);
  const sourcesId = headingId("Fuentes");
  const toc = [
    ...category.body.map((section, index) => ({ id: sectionIds[index]!, label: section.heading })),
    { id: brandsId, label: category.brandsHeading },
    { id: faqId, label: category.faqHeading },
    { id: sourcesId, label: "Fuentes" },
  ];

  return (
    <div>
      <aside className="rounded-tile border border-line bg-surface px-4 py-4" aria-label="En resumen">
        <p className="text-label font-medium uppercase tracking-label text-link">En resumen</p>
        <p className="mt-2 text-base leading-relaxed text-copy">{category.answer}</p>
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
      {category.body.map((section, index) => (
        <section key={section.heading} className="mt-12">
          <h2 id={sectionIds[index]} className={h2Class}>
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4">
            {section.blocks.map((block, blockIndex) => (
              <ContentBlock
                key={`${section.heading}-${blockIndex}`}
                block={block}
                cut={category.mercadoLibreCut}
              />
            ))}
          </div>
        </section>
      ))}
      <section className="mt-12">
        <h2 id={brandsId} className={h2Class}>
          {category.brandsHeading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-copy">
          <RichText text={category.brandsIntro} />
        </p>
        {brands.length > 0 ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/marcas/${brand.slug}`}
                  className="flex min-h-11 flex-col justify-center rounded-md border border-line bg-canvas px-4 py-3 shadow-[0_1px_2px_rgba(17,17,17,0.06)] hover:border-ink/15"
                >
                  <span className="font-medium text-ink">{brand.name}</span>
                  <span className="mt-1 text-sm leading-5 text-muted">{brand.focus}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        {category.brandsNote ? (
          <p className="mt-4 text-base leading-relaxed text-copy">
            <RichText text={category.brandsNote} />
          </p>
        ) : null}
      </section>
      <section className="mt-12">
        <h2 id={faqId} className={h2Class}>
          {category.faqHeading}
        </h2>
        <div className="mt-6 space-y-8">
          {category.faq.map((item) => (
            <div key={item.question}>
              <h3 className="text-title font-bold leading-title text-ink">{item.question}</h3>
              <p className="mt-2 text-base leading-relaxed text-copy">
                <RichText text={item.answer} />
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-12 border-t border-line pt-8">
        <h2 id={sourcesId} className="scroll-mt-28 text-xl font-bold text-ink">
          Fuentes
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-copy">
          {category.sources.map((source) => (
            <li key={source} className="pl-1">
              <RichText text={source} />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function ContentBlock({ block, cut }: { block: InlineBlock; cut?: MercadoLibreCut }) {
  if (block.type === "p") {
    return (
      <p className="text-base leading-relaxed text-copy">
        <RichText text={block.text} />
      </p>
    );
  }
  if (block.type === "h3") {
    return (
      <h3 id={headingId(block.text)} className={h3Class}>
        {block.text}
      </h3>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed text-copy">
        {block.items.map((item) => (
          <li key={item} className="pl-1">
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "ol") {
    return (
      <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed text-copy">
        {block.items.map((item) => (
          <li key={item} className="pl-1">
            <RichText text={item} />
          </li>
        ))}
      </ol>
    );
  }
  if (block.type === "callout") {
    return (
      <blockquote className="rounded-md border border-line bg-surface px-4 py-4 text-base leading-relaxed whitespace-pre-line text-copy">
        <RichText text={block.text} />
      </blockquote>
    );
  }
  if (block.type === "guideBox") {
    return <PurchaseCue block={block} cut={cut} />;
  }
  return <DataTable block={block} />;
}

function DataTable({
  block,
}: {
  block: Extract<InlineBlock, { type: "table" }>;
}) {
  return (
    <figure>
      <div className="overflow-x-auto rounded-md border border-line" tabIndex={0} role="region" aria-label={block.caption}>
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">{block.caption}</caption>
          <thead>
            <tr className="border-b border-line bg-surface text-ink">
              {block.head.map((cell) => (
                <th key={cell} scope="col" className="px-3 py-3 font-bold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={row.join("|")} className={rowIndex % 2 === 1 ? "bg-surface" : "bg-canvas"}>
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th key={cell} scope="row" className="px-3 py-3 align-top font-bold text-ink">
                      <RichText text={cell} />
                    </th>
                  ) : (
                    <td key={`${cell}-${cellIndex}`} className="px-3 py-3 align-top text-copy">
                      <RichText text={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note ? (
        <figcaption className="mt-2 text-sm leading-6 text-muted">
          <RichText text={block.note} />
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Mientras no haya corte, muestra el enlace a la guía.
 * Con `category.mercadoLibreCut` pasa a Top 3, sin precios de relleno.
 */
function PurchaseCue({
  block,
  cut,
}: {
  block: Extract<InlineBlock, { type: "guideBox" }>;
  cut?: MercadoLibreCut;
}) {
  if (!cut) {
    return (
      <aside className="rounded-md border border-line bg-canvas px-4 py-4">
        <p className="text-base leading-relaxed text-copy">
          {block.lead}{" "}
          <Link href={block.href} className="font-medium text-link underline underline-offset-2">
            {block.label}
          </Link>
        </p>
      </aside>
    );
  }

  return (
    <aside className="rounded-md border border-line bg-canvas px-4 py-4" aria-label="Top 3 en Mercado Libre">
      <p className="text-label font-medium uppercase tracking-label text-ink">Top 3 en Mercado Libre</p>
      <p className="mt-3 inline-flex rounded-xs bg-ml px-2.5 py-1 text-label font-medium text-ml-ink">
        Relevado en Mercado Libre el {formatDateNumeric(cut.surveyedAt)}
      </p>
      <ol className="mt-4 space-y-4">
        {cut.picks.map((pick, index) => (
          <li key={`${pick.brand}-${index}`} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
            <p className="font-bold text-ink">
              {index + 1}. {pick.brand}
            </p>
            <dl className="mt-2 grid gap-1 text-sm text-copy sm:grid-cols-3">
              <div>
                <dt className="text-muted">Formato</dt>
                <dd>{pick.format}</dd>
              </div>
              <div>
                <dt className="text-muted">Dosis declarada</dt>
                <dd>{pick.declaredDose}</dd>
              </div>
              <div>
                <dt className="text-muted">Precio por gramo</dt>
                <dd>{pick.pricePerGram}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-base leading-relaxed text-copy">
        <Link href={block.href} className="font-medium text-link underline underline-offset-2">
          {block.label}
        </Link>
      </p>
    </aside>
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
