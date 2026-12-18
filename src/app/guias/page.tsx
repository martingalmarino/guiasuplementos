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
      <p className="text-label font-medium uppercase tracking-label text-link">Mercado Libre</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Guías de compra</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-copy">
        Comparativas para elegir en Argentina. Si el corte de anuncios de una categoría ya cerró, la guía publica los precios. El resto deja el criterio a la vista.
      </p>
      <div className="mt-8">
        <GuideList guides={guides} heading={false} />
      </div>
    </div>
  );
}
