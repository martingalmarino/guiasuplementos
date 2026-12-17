import { CategoryIcon } from "@/components/icons";
import type { Category } from "@/data/types";
import Link from "next/link";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16" aria-labelledby="categorias-titulo">
      <p className="text-label font-medium uppercase tracking-label text-link">Suplementación deportiva en Argentina</p>
      <h1 id="categorias-titulo" className="mt-3 max-w-3xl text-4xl font-bold leading-display tracking-display text-accent sm:text-display">
        Suplementos deportivos en Argentina, explicados con criterio
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
        Qué hace cada suplemento, para quién tiene sentido y qué mirar en la etiqueta antes de comprarlo en Mercado Libre. Empezá por el tipo que estás pensando tomar o andá directo a las guías de compra.
      </p>
      <div className="mt-6 flex flex-col items-start sm:flex-row sm:flex-wrap sm:gap-x-6">
        <Link href="#guias" className="inline-flex min-h-11 items-center text-base font-medium text-link hover:underline">
          Ver las guías de compra en Mercado Libre
        </Link>
        <Link href="/metodologia" className="inline-flex min-h-11 items-center text-base font-medium text-link hover:underline">
          Cómo analizamos los suplementos
        </Link>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Sin rankings inventados: los puestos y precios de Mercado Libre se publican cuando cierra el relevamiento. Información educativa, no reemplaza la consulta con un profesional de la salud.
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/suplementos/${category.slug}`}
              className="group flex h-full min-h-40 flex-col justify-between rounded-tile border border-line bg-canvas p-4 shadow-[0_1px_2px_rgba(17,17,17,0.06)] hover:border-ink/15"
            >
              <span className="mx-auto block size-14">
                <CategoryIcon name={category.slug} className="h-full w-full" />
              </span>
              <span>
                <span className="block text-[15px] font-medium leading-tight text-ink">
                  {category.name}
                </span>
                <span className="mt-1.5 block text-xs leading-4 text-muted">
                  {category.subtitle}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-end">
        <Link href="/suplementos" className="inline-flex min-h-11 items-center text-sm font-medium text-link hover:underline">
          Ver todos los tipos de suplementos
        </Link>
      </div>
    </section>
  );
}
