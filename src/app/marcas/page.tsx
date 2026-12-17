import { BrandCards } from "@/components/home/brand-grid";
import { brands } from "@/data/brands";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Marcas",
  description:
    "Directorio de marcas de suplementos en Argentina: Star Nutrition, ENA Sport, HochSport, Eudaplen, Optimum Nutrition, Ultra Tech y más.",
  path: "/marcas",
});

export default function MarcasPage() {
  const directory = [...brands].sort((a, b) => a.name.localeCompare(b.name, "es"));

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
      <p className="text-label font-medium uppercase tracking-label text-link">Directorio</p>
      <h1 className="mt-3 text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Marcas de suplementos</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-copy">
        Marcas locales e importadas que se consiguen en Argentina. El orden es alfabético y no es un ranking. Cada ficha dice qué productos tiene y qué mirar antes de comprar.
      </p>
      <div className="mt-10">
        <BrandCards brands={directory} />
      </div>
    </div>
  );
}
