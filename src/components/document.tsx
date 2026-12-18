import { JsonLd } from "@/components/json-ld";
import { headingId } from "@/lib/format";
import { parseInline } from "@/lib/inline-text";
import { breadcrumbJsonLd } from "@/lib/seo";
import Link from "next/link";
import type { ReactNode } from "react";

const inlineLinkClass = "text-link underline underline-offset-[3px]";

export function DocumentLayout({
  eyebrow,
  title,
  lede,
  meta,
  crumbs,
  children,
  aside,
  breadcrumbSchema = true,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  meta?: ReactNode;
  crumbs: { name: string; path: string }[];
  children: ReactNode;
  aside?: ReactNode;
  /** Las páginas pilar emiten un solo @graph con su BreadcrumbList. */
  breadcrumbSchema?: boolean;
}) {
  return (
    <article className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16">
      {breadcrumbSchema ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
      <nav aria-label="Migas de pan">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden>/</span> : null}
                {last ? (
                  <span className="inline-flex min-h-11 items-center text-ink">{crumb.name}</span>
                ) : (
                  <Link href={crumb.path} className="inline-flex min-h-11 items-center text-link hover:underline">
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <p className="mt-6 text-label font-medium uppercase tracking-label text-link">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-display tracking-display text-accent sm:text-display">
        {title}
      </h1>
      {lede ? <p className="mt-5 max-w-2xl text-lg leading-8 text-copy">{lede}</p> : null}
      {meta ? <div className="mt-6 flex flex-wrap items-center gap-2">{meta}</div> : null}
      <div
        className={
          aside
            ? "mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_280px]"
            : "mt-12 min-w-0"
        }
      >
        <div className="min-w-0">{children}</div>
        {aside ? <aside className="lg:sticky lg:top-28">{aside}</aside> : null}
      </div>
    </article>
  );
}

export function Prose({
  sections,
}: {
  sections: { heading: string; paragraphs: string[] }[];
}) {
  return (
    <div>
      {sections.map((section) => (
        <section key={section.heading} className="mt-10 first:mt-0">
          <h2
            id={headingId(section.heading)}
            className="scroll-mt-28 text-2xl font-bold tracking-tight text-ink sm:text-headline"
          >
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph, index) => (
            <p key={`${section.heading}-${index}`} className="mt-4 text-base leading-8 text-copy sm:text-[17px]">
              <InlineText text={paragraph} />
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}

function InlineText({ text }: { text: string }) {
  const parts = parseInline(text);
  if (parts.length === 1 && parts[0]?.type === "text") return text;

  return parts.map((part, index) => {
    if (part.type === "text") return <span key={index}>{part.value}</span>;
    if (part.type === "internal") {
      return (
        <Link key={`${part.href}-${index}`} href={part.href} className={inlineLinkClass}>
          {part.label}
        </Link>
      );
    }
    return (
      <a
        key={`${part.href}-${index}`}
        href={part.href}
        className={inlineLinkClass}
        target="_blank"
        rel={part.rel}
      >
        {part.label}
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
    );
  });
}

export function CheckList({ id, title, items }: { id?: string; title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 id={id ?? headingId(title)} className="scroll-mt-28 text-2xl font-bold tracking-tight text-ink">
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-base leading-7 text-copy">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-badge" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SideLinks({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; detail?: string }[];
}) {
  return (
    <div className="rounded-md border border-line bg-canvas p-5 shadow-[0_1px_2px_rgba(17,17,17,0.06)]">
      <h2 className="text-label font-medium uppercase tracking-label text-muted">{title}</h2>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.href} className="border-b border-line last:border-b-0">
            <Link href={link.href} className="flex min-h-11 flex-col justify-center py-2 text-link hover:underline">
              <span className="block text-sm font-medium">{link.label}</span>
              {link.detail ? <span className="mt-0.5 block text-xs text-muted no-underline">{link.detail}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Pill({ children, tone = "badge" }: { children: ReactNode; tone?: "badge" | "ml" | "neutral" }) {
  const styles =
    tone === "ml"
      ? "bg-ml text-ml-ink"
      : tone === "neutral"
        ? "bg-surface text-ink"
        : "bg-badge text-on-badge";
  return (
    <span className={`inline-flex items-center rounded-xs px-2.5 py-1 text-label font-medium uppercase tracking-label ${styles}`}>
      {children}
    </span>
  );
}
