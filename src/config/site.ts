/**
 * Identidad provisoria del portal.
 * Cuando Martín defina la marca, alcanza con cambiar `name` y `mark`:
 * header, footer, metadata, schema y el isotipo leen este archivo.
 */
export const site = {
  name: "Guía Suplementos",
  mark: "GS",
  tagline: "Criterio para comprar suplementos en Argentina",
  description:
    "Portal de suplementación deportiva en Argentina. Guías de compra, reseñas y criterios claros para elegir creatina, proteína, pre-entreno y más, con lectura pensada para Mercado Libre.",
  url: "https://guiasuplementos.com.ar",
  locale: "es_AR",
  language: "es-AR",
  editionYear: 2027,
  country: "Argentina",
  mercadoLibreLabel: "Actualizado · Análisis Mercado Libre",
  affiliateNotice:
    "Algunos enlaces a Mercado Libre pueden ser de afiliado. Si comprás desde esos enlaces, el portal puede recibir una comisión sin costo extra para vos. Los precios, puntajes y puestos marcados como pendientes no son datos: se publican cuando cierra el corte de anuncios.",
} as const;

export const mainNav = [
  { href: "/suplementos", label: "Suplementos" },
  { href: "/marcas", label: "Marcas" },
  { href: "/articulos", label: "Artículos" },
  { href: "/guias", label: "Guías" },
] as const;
