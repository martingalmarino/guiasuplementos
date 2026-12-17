import { BrandCards } from "@/components/home/brand-grid";
import { brands } from "@/data/brands";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Marcas",
  description:
    "Directorio de marcas de suplementos presentes en Argentina: Star Nutrition, ENA, Gentech, Pulver, Optimum Nutrition y más.",
  path: "/marcas",
});

export default function MarcasPage() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Directorio</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Marcas de suplementos</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Marcas locales e internacionales que se consiguen en Argentina. Cada ficha dice en qué categorías entra al análisis. El monograma no es el logo oficial.
      </p>
      <div className="mt-10">
        <BrandCards brands={brands} />
      </div>
    </div>
  );
}
