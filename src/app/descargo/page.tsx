import { DocumentLayout } from "@/components/document";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Descargo",
  description:
    "Descargo informativo de Guía Suplementos sobre nutrición, suplementación y el uso de la información publicada.",
  path: "/descargo",
});

export default function DescargoPage() {
  return (
    <DocumentLayout
      eyebrow="Aviso"
      title="Descargo informativo"
      lede="Lo que leés en el portal sirve para comparar y entender. No reemplaza a un profesional de la salud."
      crumbs={[
        { name: "Inicio", path: "/" },
        { name: "Descargo", path: "/descargo" },
      ]}
    >
      <div className="max-w-2xl space-y-4 text-[17px] leading-8 text-copy">
        <p>
          {site.name} publica guías y notas educativas sobre suplementación deportiva en Argentina. El contenido no es diagnóstico, tratamiento ni indicación médica, y no reemplaza la consulta con un médico o un licenciado en nutrición.
        </p>
        <p>
          Los suplementos no diagnostican, tratan, curan ni previenen enfermedades. Si estás embarazada, amamantando, tomás medicación o tenés una condición de salud, consultá antes de suplementarte. Lo mismo si sos menor de edad: la decisión corresponde a un adulto responsable y a un profesional.
        </p>
        <p>
          Los nombres y logos de marcas se usan para identificar productos que circulan en el mercado argentino. No implican patrocinio ni respaldo de esas empresas.
        </p>
        <p>
          Precios, stock y vendedores de Mercado Libre cambian. Una guía fechada describe el criterio y, cuando el corte esté publicado, el momento en que se tomó. Confirmá el anuncio antes de comprar.
        </p>
        <p>
          Algunos enlaces a Mercado Libre pueden ser de afiliado. Si comprás desde esos enlaces, {site.name} puede recibir una comisión sin costo extra. Un precio, un puntaje o un puesto marcado como pendiente no es un dato publicado.
        </p>
        <p>
          Los resultados del entrenamiento dependen de la comida, el descanso, la constancia y la respuesta de cada persona. Ninguna ficha promete un cambio físico.
        </p>
      </div>
    </DocumentLayout>
  );
}
