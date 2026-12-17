import { brandToneClass } from "@/data/brands";
import type { Brand } from "@/data/types";
import Image from "next/image";
import Link from "next/link";

const cardShadow = "shadow-[0_1px_2px_rgba(17,17,17,0.06)]";

export function BrandMark({
  brand,
  framed = false,
  alt = "",
}: {
  brand: Brand;
  framed?: boolean;
  /** Vacío en las tarjetas, donde el nombre ya está en el enlace. */
  alt?: string;
}) {
  if (brand.logo) {
    return (
      <span
        className={`relative block shrink-0 overflow-hidden bg-canvas ${framed ? "h-28 w-44 rounded-md border border-line" : "h-16 w-full sm:h-28"}`}
      >
        <Image
          src={brand.logo}
          alt={alt}
          width={brand.logoWidth}
          height={brand.logoHeight}
          unoptimized
          priority={framed}
          style={{ width: "100%", height: "100%" }}
          className={`absolute inset-0 box-border object-contain ${framed ? "p-3.5" : "p-1 sm:p-3"}`}
        />
      </span>
    );
  }

  return (
    <span
      className={`grid place-items-center rounded-md font-bold tracking-tight ${brandToneClass[brand.tone]} ${framed ? "size-16 text-xl" : "size-12 text-sm"}`}
    >
      <span aria-hidden>{brand.monogram}</span>
    </span>
  );
}

export function BrandCards({ brands }: { brands: Brand[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {brands.map((brand) => (
        <li key={brand.slug}>
          <Link
            href={`/marcas/${brand.slug}`}
            className={`flex h-full flex-col rounded-md border border-line bg-canvas p-4 hover:border-ink/15 ${cardShadow}`}
          >
            <BrandMark brand={brand} />
            <span className="mt-3">
              <span className="block text-[15px] font-medium leading-tight text-ink">{brand.name}</span>
              <span className="mt-1 block text-xs leading-4 text-copy">{brand.focus}</span>
              <span className="mt-1 block text-label uppercase tracking-label text-muted">{brand.origin}</span>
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
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-label font-medium uppercase tracking-label text-link">Marcas en Argentina</p>
        <h2 id="marcas-titulo" className="mt-3 text-3xl font-bold leading-headline tracking-headline text-accent sm:text-headline">
          Marcas de suplementos en Argentina
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-copy">
          Conocé qué ofrece cada marca, en qué categorías tiene productos y cómo se compara con otras. Estar en esta selección no es un puesto ni una recomendación: es un mapa para orientarte.
        </p>
        <div className="mt-8">
          <BrandCards brands={brands} />
        </div>
        <div className="mt-4 flex justify-end">
          <Link href="/marcas" className="inline-flex min-h-11 items-center text-sm font-medium text-link hover:underline">
            Ver todas las marcas de suplementos
          </Link>
        </div>
      </div>
    </section>
  );
}
