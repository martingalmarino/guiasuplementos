import { CostCalculator } from "@/components/cost-calculator";
import { GuideComparisonTable } from "@/components/guide-comparison-table";
import { RichText } from "@/components/rich-text";
import { AffiliateNotice, TableOfContents } from "@/components/story";
import { creatineComparison } from "@/lib/creatine-comparison";
import { creatineRanking, type CreatineGuideDoc, type GuideBlock, type GuideSection } from "@/lib/creatine-guide-doc";
import type { ReactNode } from "react";

const h2Class =
  "scroll-mt-28 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline";

export function CreatineGuideBody({
  doc,
  lead,
  renderAside,
}: {
  doc: CreatineGuideDoc;
  lead?: ReactNode;
  /** Se pinta dos veces en desktop: junto al texto de arriba y junto al de abajo. */
  renderAside?: () => ReactNode;
}) {
  const toc = doc.sections.map((section) => ({ id: section.id, label: section.heading }));
  const splitAt = doc.sections.findIndex((section) =>
    section.blocks.some((block) => block.type === "table" && block.head[0] === "Orden por costo por 5 g"),
  );
  const before = splitAt < 0 ? doc.sections : doc.sections.slice(0, splitAt);
  const tableSection = splitAt < 0 ? undefined : doc.sections[splitAt];
  const after = splitAt < 0 ? [] : doc.sections.slice(splitAt + 1);

  const intro = (
    <>
      {lead}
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
      {before.map((section) => (
        <GuideSectionView key={section.id} section={section} />
      ))}
    </>
  );

  if (!tableSection || !renderAside) {
    return (
      <div className="min-w-0 max-w-full">
        {intro}
        {tableSection ? <GuideSectionView section={tableSection} /> : null}
        {after.map((section) => (
          <GuideSectionView key={section.id} section={section} />
        ))}
      </div>
    );
  }

  return (
    <div className="min-w-0 max-w-full lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-x-12">
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">{intro}</div>
      <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block">
        <div className="lg:sticky lg:top-28">{renderAside()}</div>
      </aside>
      <div className="min-w-0 lg:col-span-2 lg:col-start-1 lg:row-start-2">
        <GuideSectionView section={tableSection} />
      </div>
      <div className="min-w-0 lg:col-start-1 lg:row-start-3">
        {after.map((section) => (
          <GuideSectionView key={section.id} section={section} />
        ))}
      </div>
      <aside className="mt-12 lg:col-start-2 lg:row-start-3 lg:mt-0 lg:pt-12">
        <div className="lg:sticky lg:top-28">{renderAside()}</div>
      </aside>
    </div>
  );
}

function GuideSectionView({ section }: { section: GuideSection }) {
  return (
    <section className="mt-12 min-w-0">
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
  if (block.head[0] === "Orden por costo por 5 g") return <GuideComparisonTable {...creatineComparison} />;
  return <DetailTable head={block.head} rows={block.rows} />;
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
