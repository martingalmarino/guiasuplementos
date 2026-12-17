import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import Link from "next/link";
import type { ReactNode } from "react";

export function DocumentLayout({
  eyebrow,
  title,
  lede,
  meta,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  meta?: ReactNode;
  crumbs: { name: string; path: string }[];
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label="Migas de pan">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden>/</span> : null}
                {last ? (
                  <span className="text-ink-soft">{crumb.name}</span>
                ) : (
                  <Link href={crumb.path} className="hover:text-forest">
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      {lede ? <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{lede}</p> : null}
      {meta ? <div className="mt-6 flex flex-wrap items-center gap-2">{meta}</div> : null}
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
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
          <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-[17px] leading-8 text-ink-soft">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}

export function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl tracking-tight">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[16px] leading-7 text-ink-soft">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" />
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
    <div className="rounded-3xl border border-line bg-card p-5">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{title}</h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.href} className="border-b border-line/80 last:border-b-0">
            <Link href={link.href} className="block py-3 hover:text-forest">
              <span className="block text-sm font-medium">{link.label}</span>
              {link.detail ? <span className="mt-0.5 block text-xs text-muted">{link.detail}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Pill({ children, tone = "forest" }: { children: ReactNode; tone?: "forest" | "clay" }) {
  const styles =
    tone === "clay" ? "bg-clay-soft text-clay" : "bg-moss text-forest";
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${styles}`}>
      {children}
    </span>
  );
}
