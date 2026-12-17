import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { formatDate } from "@/lib/format";
import type { Crumb } from "@/lib/seo";

export function ContentPage({
  title,
  description,
  crumbs,
  placeholder,
  date,
  children,
}: {
  title: string;
  description: string;
  crumbs: Crumb[];
  placeholder?: boolean;
  date?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-2xl px-5 py-10 md:py-14">
      <Breadcrumbs items={crumbs} />
      <header className="mt-6">
        <h1 className="font-display text-[2rem] leading-[1.15] tracking-tight text-ink md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
        {date ? (
          <p className="mt-4 text-sm text-soft">
            {placeholder ? "Fecha de ejemplo: " : "Actualizado el "}
            <time dateTime={date}>{formatDate(date)}</time>
          </p>
        ) : null}
      </header>
      {placeholder ? (
        <div className="mt-6">
          <PlaceholderNote />
        </div>
      ) : null}
      {children}
    </article>
  );
}
