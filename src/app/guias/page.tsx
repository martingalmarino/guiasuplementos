import { GuideList } from "@/components/home/guide-list";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Guías de compra",
  description:
    "Guías de compra de suplementos en Mercado Libre Argentina: creatina, whey, pre-entrenos, ganadores de peso y aminoácidos.",
  path: "/guias",
});

export default function GuiasPage() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Mercado Libre</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight sm:text-5xl">Guías de compra</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Comparativas para elegir en Argentina. Cada guía deja el criterio a la vista y reserva el ranking para cuando el corte de anuncios cierra.
      </p>
      <div className="mt-8">
        <GuideList guides={guides} heading={false} />
      </div>
    </div>
  );
}
