import Link from "next/link";
import { ExampleMark } from "@/components/ExampleMark";
import { formatDate, kindLabel } from "@/lib/format";

type ArticleCardProps = {
  href: string;
  title: string;
  description: string;
  date: string;
  kind: "noticia" | "resena";
  placeholder: boolean;
  variant: "featured" | "compact";
};

export function ArticleCard({
  href,
  title,
  description,
  date,
  kind,
  placeholder,
  variant,
}: ArticleCardProps) {
  const featured = variant === "featured";

  return (
    <article className="h-full">
      <Link
        href={href}
        className={
          featured
            ? "flex h-full flex-col border-t-4 border-lime bg-primary px-5 py-6 text-bg md:px-7 md:py-8"
            : "flex h-full flex-col border border-line border-t-4 border-t-primary bg-paper p-4"
        }
      >
        <p
          className={
            featured
              ? "flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-lime"
              : "flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-primary"
          }
        >
          <span>{kindLabel[kind]}</span>
          {placeholder ? <ExampleMark /> : null}
        </p>
        <h3
          className={
            featured
              ? "mt-4 font-display text-2xl leading-tight tracking-tight md:text-[1.75rem]"
              : "mt-3 font-display text-base leading-snug tracking-tight text-ink sm:text-lg"
          }
        >
          {title}
        </h3>
        <p
          className={
            featured
              ? "mt-3 text-base leading-relaxed text-foam"
              : "mt-2 line-clamp-3 text-sm leading-relaxed text-muted"
          }
        >
          {description}
        </p>
        <time
          dateTime={date}
          className={
            featured ? "mt-auto pt-6 text-sm text-foam" : "mt-auto pt-4 text-sm text-soft"
          }
        >
          {formatDate(date)}
        </time>
      </Link>
    </article>
  );
}
