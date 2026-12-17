import { CheckList, DocumentLayout } from "@/components/document";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Metodología",
  description:
    "Cómo Guía Suplementos va a leer anuncios de Mercado Libre Argentina: dosis, precio por servicio y reputación del vendedor.",
  path: "/metodologia",
});

export default function MetodologiaPage() {
  return (
    <DocumentLayout
      eyebrow="Criterio"
      title="Cómo analizamos Mercado Libre"
      lede="La edición 2027 ordena suplementos que se consiguen en Argentina. El método es público para que el ranking, cuando cierre, se pueda discutir."
      crumbs={[
        { name: "Inicio", path: "/" },
        { name: "Metodología", path: "/metodologia" },
      ]}
    >
      <CheckList
        title="Qué entra en la cuenta"
        items={[
          "Precio por gramo o por servicio efectivo, no el precio tachado del anuncio.",
          "Dosis declarada del principio que importa: creatina, proteína o cafeína.",
          "Formato y tamaño real del envase.",
          "Coincidencia entre etiqueta, ficha técnica y fotos.",
          "Historial del vendedor: ventas, reclamos y si la publicación es de una tienda reconocible.",
        ]}
      />
      <CheckList
        title="Qué deja una ficha afuera del corte principal"
        items={[
          "Pureza o energía prometidas sin un dato que se pueda comparar.",
          "Blends que no dicen cuánto hay de cada cosa.",
          "Pre-entrenos que no declaran miligramos de cafeína.",
          "Anuncios donde el frasco y el texto no coinciden.",
        ]}
      />
      <section className="mt-10 max-w-2xl space-y-4 text-[17px] leading-8 text-copy">
        <h2 id="que-no-es" className="scroll-mt-28 text-2xl font-bold tracking-tight text-ink">Qué no es este análisis</h2>
        <p>
          No es un ensayo de laboratorio propio ni un consejo médico. Es una lectura de lo que el comprador puede ver en Mercado Libre Argentina más el criterio editorial de {site.name}.
        </p>
        <p>
          Hasta que el corte de una guía cierra, la página muestra la estructura: criterios, alertas y el lugar del ranking. No publicamos un top inventado para llenar la grilla.
        </p>
      </section>
    </DocumentLayout>
  );
}
