/**
 * Identidad del portal.
 * El nombre es provisorio: al cambiar `name`, el wordmark del header y del
 * footer se actualiza solo. La primera palabra queda en Roboto 700 y el resto
 * en Roboto 500. El isotipo es la cápsula y no lleva iniciales.
 */
export const site = {
  name: "Guía Suplementos",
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

/** Primera palabra del nombre en peso 700; el resto, si lo hay, en peso 500. */
export function siteWordmark(name: string): { lead: string; rest: string } {
  const trimmed = name.trim().replace(/\s+/g, " ");
  const space = trimmed.indexOf(" ");
  if (space === -1) return { lead: trimmed, rest: "" };
  return { lead: trimmed.slice(0, space), rest: trimmed.slice(space + 1) };
}

export const mainNav = [
  { href: "/suplementos", label: "Suplementos" },
  { href: "/marcas", label: "Marcas" },
  { href: "/articulos", label: "Noticias" },
  { href: "/guias", label: "Guías" },
] as const;
