import { ContentBlock } from "@/components/category-article";
import { RichText } from "@/components/rich-text";
import { SourcesDisclosure } from "@/components/sources";
import { TableOfContents } from "@/components/story";
import type { Article } from "@/data/types";
import { headingId } from "@/lib/format";
import Link from "next/link";

const h2Class =
  "scroll-mt-28 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline";

const relatedCardClass =
  "flex h-full min-h-11 flex-col justify-center rounded-md border border-line bg-canvas px-4 py-3 shadow-[0_1px_2px_rgba(17,17,17,0.06)] transition-colors duration-150 ease-out hover:border-ink/15 hover:bg-surface motion-reduce:transition-none";

export function ArticleBody({ article, related }: { article: Article; related: Article[] }) {
  const sectionIds = uniqueHeadingIds(article.sections.map((section) => section.heading));
  const faqId = headingId("Preguntas frecuentes");
  const relatedId = headingId("Seguir leyendo");
  const sourcesId = headingId("Fuentes");
  const toc = [
    ...article.sections.map((section, index) => ({ id: sectionIds[index]!, label: section.heading })),
    { id: faqId, label: "Preguntas frecuentes" },
    ...(related.length > 0 ? [{ id: relatedId, label: "Seguir leyendo" }] : []),
    { id: sourcesId, label: "Fuentes" },
  ];

  return (
    <div>
      <aside className="rounded-tile border border-line bg-surface px-4 py-4" aria-label="En resumen">
        <p className="text-label font-medium uppercase tracking-label text-link">En resumen</p>
        <p className="mt-2 text-base leading-relaxed text-copy">
          <RichText text={article.answer} />
        </p>
      </aside>
      <TableOfContents items={toc} />
      {article.sections.map((section, index) => (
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
          Preguntas frecuentes
        </h2>
        <div className="mt-6 space-y-8">
          {article.faq.map((item) => (
            <div key={item.question}>
              <h3 className="text-title font-bold leading-title text-ink">{item.question}</h3>
              <p className="mt-2 text-base leading-relaxed text-copy">
                <RichText text={item.answer} />
              </p>
            </div>
          ))}
        </div>
      </section>
      {related.length > 0 ? (
        <section className="mt-12">
          <h2 id={relatedId} className={h2Class}>
            Seguir leyendo
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug} className="h-full">
                <Link href={`/articulos/${item.slug}`} className={relatedCardClass}>
                  <span className="text-label font-medium uppercase tracking-label text-link">{item.category}</span>
                  <span className="mt-1 text-base font-medium leading-6 text-ink">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <SourcesDisclosure id={sourcesId} sources={article.sources} />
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
