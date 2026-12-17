import { brandToneClass } from "@/data/brands";
import type { Brand } from "@/data/types";
import Image from "next/image";
import Link from "next/link";

export function BrandMark({ brand, framed = false }: { brand: Brand; framed?: boolean }) {
  if (brand.logo) {
    return (
      <span
        className={`relative block bg-white ${framed ? "h-28 w-44 shrink-0 rounded-2xl ring-1 ring-line" : "h-16 w-full rounded-2xl ring-1 ring-line/80 lg:h-28"}`}
      >
        <Image
          src={brand.logo}
          alt=""
          fill
          unoptimized
          sizes={framed ? "176px" : "240px"}
          className={framed ? "object-contain p-3.5" : "object-contain p-2 lg:p-3.5"}
        />
      </span>
    );
  }

  return (
    <span
      className={`grid place-items-center rounded-2xl font-serif tracking-tight ${brandToneClass[brand.tone]} ${framed ? "size-16 text-xl" : "size-12 text-sm"}`}
    >
      {brand.monogram}
    </span>
  );
}

export function BrandCards({ brands }: { brands: Brand[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {brands.map((brand) => (
        <li key={brand.slug}>
          <Link
            href={`/marcas/${brand.slug}`}
            className="group flex aspect-[5/4] flex-col justify-between rounded-3xl border border-line bg-card p-4 motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-forest/40 sm:aspect-square sm:p-5"
          >
            <BrandMark brand={brand} />
            <span>
                  <span className="block text-[15px] font-medium leading-tight text-ink">{brand.name}</span>
                  <span className="mt-1 line-clamp-2 text-xs leading-4 text-ink-soft">{brand.focus}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.12em] text-muted">{brand.origin}</span>
                </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BrandGrid({ brands }: { brands: Brand[] }) {
  return (
    <section className="border-t border-line" aria-labelledby="marcas-titulo">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Laboratorios</p>
        <h2 id="marcas-titulo" className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Marcas de suplementos
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
          Las que más se cruzan en Argentina, con el logo de cada marca.
        </p>
        <div className="mt-8">
          <BrandCards brands={brands} />
        </div>
        <div className="mt-6 flex justify-end">
          <Link href="/marcas" className="text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:text-forest hover:decoration-forest">
            Ver todas
          </Link>
        </div>
      </div>
    </section>
  );
}
