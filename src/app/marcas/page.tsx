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
      <p className="text-label font-medium uppercase tracking-label text-link">Directorio</p>
      <h1 className="mt-3 text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Marcas de suplementos</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-copy">
        Marcas locales e internacionales que se consiguen en Argentina. Cada ficha dice en qué categorías entra al análisis.
      </p>
      <div className="mt-10">
        <BrandCards brands={brands} />
      </div>
    </div>
  );
}
