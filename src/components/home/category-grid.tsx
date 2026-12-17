import { CategoryIcon } from "@/components/icons";
import type { Category } from "@/data/types";
import Link from "next/link";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="categorias-titulo">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Catálogo</p>
      <h1 id="categorias-titulo" className="mt-3 max-w-xl font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
        Explorar por tipos de suplementos
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
        Seis familias para entrar por lo que estás por comprar. Cada ficha dice para quién sirve, qué mirar y qué dejar pasar.
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/suplementos/${category.slug}`}
              className="group flex aspect-square flex-col justify-between rounded-3xl border border-line bg-card p-4 motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-forest/40 hover:shadow-[0_18px_40px_-28px_rgba(22,24,21,0.55)]"
            >
              <span className="block h-[4.5rem] w-[4.5rem] origin-left motion-safe:transition motion-safe:duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
                <CategoryIcon name={category.slug} className="h-full w-full" />
              </span>
              <span>
                <span className="block text-[15px] font-medium leading-tight tracking-tight text-ink">
                  {category.name}
                </span>
                <span className="mt-1.5 block text-[12px] leading-4 text-muted">
                  {category.subtitle}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
