import { RichText } from "@/components/rich-text";

/** Fuentes colapsadas, el mismo patrón que las fichas de marca. */
export function SourcesDisclosure({ id, sources }: { id: string; sources: string[] }) {
  return (
    <section className="mt-12 border-t border-line pt-8">
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm px-2 py-1 -mx-2 transition-colors duration-150 ease-out hover:bg-surface motion-reduce:transition-none [&::-webkit-details-marker]:hidden [&::marker]:content-none">
          <h2 id={id} className="scroll-mt-28 text-xl font-bold leading-snug text-ink">
            Fuentes consultadas ({sources.length})
          </h2>
          <SourcesChevron />
        </summary>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 [overflow-wrap:anywhere] text-copy">
          {sources.map((source) => (
            <li key={source} className="pl-1">
              <RichText text={source} />
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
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
