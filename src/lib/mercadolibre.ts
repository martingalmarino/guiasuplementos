import type { CategorySlug } from "@/data/types";

const queries: Record<CategorySlug, string> = {
  creatinas: "creatina",
  proteinas: "proteina-whey",
  "ganador-de-peso": "ganador-de-peso",
  aminoacidos: "aminoacidos",
  "pre-entrenos": "pre-entreno",
  vitaminas: "vitaminas",
};

/** Búsqueda pública de la categoría. No apunta a un anuncio ni a un precio. */
export function mercadoLibreSearch(category: CategorySlug) {
  return `https://listado.mercadolibre.com.ar/${queries[category]}`;
}
