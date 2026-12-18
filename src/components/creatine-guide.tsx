import { CostCalculator } from "@/components/cost-calculator";
import { RichText } from "@/components/rich-text";
import { AffiliateNotice, TableOfContents } from "@/components/story";
import { creatineRanking, type CreatineGuideDoc, type GuideBlock } from "@/lib/creatine-guide-doc";

const h2Class =
  "scroll-mt-28 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline";

export function CreatineGuideBody({ doc }: { doc: CreatineGuideDoc }) {
  const toc = doc.sections.map((section) => ({ id: section.id, label: section.heading }));

  return (
    <div className="min-w-0 max-w-full">
      <aside className="rounded-tile border border-line bg-surface px-4 py-4" aria-label="En resumen">
        <p className="text-label font-medium uppercase tracking-label text-link">En resumen</p>
        <p className="mt-2 text-base leading-relaxed text-copy">
          <RichText text={doc.answer} />
        </p>
      </aside>
      <div className="mt-6">
        <AffiliateNotice notice={doc.affiliateNotice} />
      </div>
      <TableOfContents items={toc} />
      {doc.sections.map((section) => (
        <section key={section.id} className="mt-12 min-w-0">
          <h2 id={section.id} className={h2Class}>
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4">
            {section.blocks.map((block, index) => (
              <GuideBlockView key={`${section.id}-${index}`} block={block} />
            ))}
            {section.heading.startsWith("¿Cómo calcular") ? <CostCalculator /> : null}
          </div>
        </section>
      ))}
    </div>
  );
}

function GuideBlockView({ block }: { block: GuideBlock }) {
  if (block.type === "p") {
    return (
      <p className="text-base leading-relaxed text-copy [overflow-wrap:anywhere]">
        <RichText text={block.text} />
      </p>
    );
  }
  if (block.type === "h3") {
    const ficha = creatineRanking.some((item) => item.id === block.id);
    return (
      <h3
        id={block.id}
        className={`scroll-mt-28 text-title font-bold leading-title text-ink ${ficha ? "border-t border-line pt-8" : ""}`}
      >
        {block.text}
      </h3>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed text-copy">
        {block.items.map((item) => (
          <li key={item} className="pl-1 [overflow-wrap:anywhere]">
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
          <li key={item} className="pl-1 [overflow-wrap:anywhere]">
            <RichText text={item} />
          </li>
        ))}
      </ol>
    );
  }
  if (block.head[0] === "Orden por costo por 5 g") return <ComparisonTable head={block.head} rows={block.rows} />;
  return <DetailTable head={block.head} rows={block.rows} />;
}

function ComparisonTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <>
      <ol className="space-y-3 md:hidden">
        {rows.map((row) => (
          <li key={row[6] ?? row.join("|")} className="rounded-md border border-line bg-canvas p-4">
            <p className="text-label font-medium uppercase tracking-label text-muted">
              Orden <RichText text={row[0] ?? ""} />
            </p>
            <div className="mt-2 flex items-start justify-between gap-3">
              <p className="min-w-0 text-base font-medium leading-6 text-ink">
                <RichText text={row[1] ?? ""} />
              </p>
              <p className="shrink-0 text-right">
                <span className="block text-label font-medium uppercase tracking-label text-muted">Costo por 5 g</span>
                <span className="mt-1 block text-base font-bold whitespace-nowrap text-ink">
                  <RichText text={row[3] ?? ""} />
                </span>
              </p>
            </div>
            <details className="mt-2">
              <summary className="flex min-h-11 cursor-pointer list-none items-center text-sm font-medium text-link [&::-webkit-details-marker]:hidden">
                Precio, vendedor y ficha
              </summary>
              <dl className="space-y-3 pb-2 text-sm">
                <Field term={head[2] ?? "Precio del envase"} value={row[2] ?? ""} />
                <Field term={head[4] ?? "Costo de 150 g"} value={row[4] ?? ""} />
                <Field term={head[5] ?? "Vendedor"} value={row[5] ?? ""} />
                <Field term={head[6] ?? "Ficha"} value={row[6] ?? ""} />
              </dl>
            </details>
          </li>
        ))}
      </ol>
      <div className="hidden max-w-full md:block">
        <div
          className="max-w-full overflow-x-auto rounded-md border border-line"
          tabIndex={0}
          role="region"
          aria-label="Creatinas ordenadas por costo por 5 g"
        >
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Diez creatinas monohidrato de 300 g ordenadas por costo por 5 g. Precios en Mercado Libre Argentina al
              18/12/2026.
            </caption>
            <thead>
              <tr className="border-b border-line bg-surface text-ink">
                {head.map((cell, index) => (
                  <th
                    key={cell}
                    scope="col"
                    className={`px-3 py-3 align-bottom font-bold ${index === 1 ? "sticky left-0 z-20 min-w-44 bg-surface" : ""}`}
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => {
                const zebra = rowIndex % 2 === 1 ? "bg-surface" : "bg-canvas";
                return (
                  <tr key={row[6] ?? row.join("|")} className={`border-b border-line last:border-b-0 ${zebra}`}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 1 ? (
                        <th
                          key={cell}
                          scope="row"
                          className={`sticky left-0 z-10 min-w-44 px-3 py-3 align-top font-bold text-ink ${zebra}`}
                        >
                          <RichText text={cell} />
                        </th>
                      ) : (
                        <td
                          key={`${cell}-${cellIndex}`}
                          className={`px-3 py-3 align-top text-copy ${cellIndex === 0 || cellIndex === 3 ? "whitespace-nowrap" : ""}`}
                        >
                          <RichText text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function DetailTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="max-w-full overflow-x-auto rounded-md border border-line">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">{head.join(", ")}</caption>
        <thead className="sr-only">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={row[0] ?? String(rowIndex)} className={rowIndex % 2 === 1 ? "bg-surface" : "bg-canvas"}>
              <th scope="row" className="w-[38%] px-3 py-3 align-top font-bold text-ink">
                <RichText text={row[0] ?? ""} />
              </th>
              <td className="px-3 py-3 align-top text-copy [overflow-wrap:anywhere]">
                <RichText text={row[1] ?? ""} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Field({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{term}</dt>
      <dd className="mt-1 font-medium text-ink [overflow-wrap:anywhere]">
        <RichText text={value} />
      </dd>
    </div>
  );
}
