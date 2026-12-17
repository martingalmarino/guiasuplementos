import Link from "next/link";

export function SectionHeader({
  id,
  index,
  title,
  dek,
  links,
}: {
  id: string;
  index: string;
  title: string;
  dek?: string;
  links?: { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="font-display text-sm font-semibold text-primary">{index}</p>
        <h2
          id={id}
          className="mt-1 font-display text-2xl tracking-tight text-ink md:text-[2rem]"
        >
          {title}
        </h2>
        {dek ? (
          <p className="mt-2 text-base leading-relaxed text-muted">{dek}</p>
        ) : null}
      </div>
      {links && links.length > 0 ? (
        <div className="flex shrink-0 flex-wrap gap-x-5 gap-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
