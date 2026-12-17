import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

export function ListingPage({
  title,
  description,
  crumbs,
  children,
}: {
  title: string;
  description: string;
  crumbs: Crumb[];
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 md:py-14">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-6 max-w-2xl">
        <h1 className="font-display text-[2rem] leading-[1.15] tracking-tight text-ink md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
      </header>
      <div className="mt-6 max-w-2xl">
        <PlaceholderNote />
      </div>
      <div className="mt-10">{children}</div>
    </div>
  );
}
