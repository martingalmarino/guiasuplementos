import { CategoryIcon } from "@/components/icons";
import { categories } from "@/data/categories";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "Suplementos",
  description:
    "Creatinas, proteínas, ganadores de peso, aminoácidos, pre-entrenos y vitaminas explicados para comprar en Argentina.",
  path: "/suplementos",
});

export default function SuplementosPage() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Catálogo</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-5xl">Tipos de suplementos</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Entrá por lo que estás por comprar. Cada ficha dice para quién tiene sentido, qué mirar en la etiqueta y qué dejar pasar en Mercado Libre.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/suplementos/${category.slug}`}
              className="group flex h-full gap-4 rounded-3xl border border-line bg-card p-5 motion-safe:transition hover:border-forest/40"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-moss text-forest group-hover:bg-forest group-hover:text-paper">
                <CategoryIcon name={category.slug} />
              </span>
              <span>
                <span className="block font-medium text-ink">{category.name}</span>
                <span className="mt-1 block text-sm leading-6 text-muted">{category.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
