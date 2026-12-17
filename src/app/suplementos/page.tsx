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
      <p className="text-label font-medium uppercase tracking-label text-link">Catálogo</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Tipos de suplementos</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-copy">
        Entrá por lo que estás por comprar. Cada ficha dice para quién tiene sentido, qué mirar en la etiqueta y qué dejar pasar en Mercado Libre.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/suplementos/${category.slug}`}
              className="group flex h-full min-h-11 gap-4 rounded-tile border border-line bg-canvas p-5 shadow-[0_1px_2px_rgba(17,17,17,0.06)] hover:border-ink/15"
            >
              <span className="block size-[4.5rem] shrink-0 origin-center motion-safe:transition group-hover:scale-105">
                <CategoryIcon name={category.slug} className="h-full w-full" />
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
