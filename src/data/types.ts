export type CategorySlug =
  | "creatinas"
  | "proteinas"
  | "ganador-de-peso"
  | "aminoacidos"
  | "pre-entrenos"
  | "vitaminas";

export type ArtVariant =
  | "creatina"
  | "whey"
  | "masa"
  | "cadena"
  | "chispa"
  | "vitamina";

export type BrandTone = "ink" | "forest" | "clay" | "olive";

export type Section = {
  heading: string;
  /**
   * Texto plano. Un enlace inline se escribe `[texto](/ruta)` o `[texto](https://…)`.
   * `Prose` resuelve los internos con next/link y los externos con el rel que corresponda.
   */
  paragraphs: string[];
};

/** Texto con `**negrita**`, `*cursiva*` y enlaces `[ancla](/ruta)`. */
export type RichString = string;

export type InlineBlock =
  | { type: "p"; text: RichString }
  | { type: "h3"; text: string }
  | { type: "ul"; items: RichString[] }
  | { type: "ol"; items: RichString[] }
  | {
      type: "table";
      caption: string;
      head: string[];
      rows: RichString[][];
      note?: RichString;
    }
  | { type: "callout"; text: RichString }
  | { type: "guideBox"; lead: string; href: string; label: string };

export type CategorySection = {
  heading: string;
  blocks: InlineBlock[];
};

export type CategoryFaq = {
  question: string;
  answer: RichString;
};

export type CategoryAsideLink = {
  href: string;
  label: string;
  detail?: string;
};

/**
 * Corte real de Mercado Libre. No completar con ejemplos.
 * Si está presente, la caja de enlace a la guía pasa a "Top 3 en Mercado Libre"
 * y el JSON-LD de la página suma un ItemList.
 */
export type MercadoLibreCut = {
  surveyedAt: string;
  picks: {
    brand: string;
    format: string;
    declaredDose: string;
    pricePerGram: string;
  }[];
};

export type Category = {
  slug: CategorySlug;
  name: string;
  subtitle: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  /** Nombre de `about` en el JSON-LD CollectionPage. */
  about: string;
  answer: string;
  body: CategorySection[];
  faqHeading: string;
  faq: CategoryFaq[];
  sources: string[];
  brandsHeading: string;
  brandsIntro: RichString;
  brandsNote?: RichString;
  aside: CategoryAsideLink[];
  mercadoLibreCut?: MercadoLibreCut;
};

export type Brand = {
  slug: string;
  name: string;
  /** Official lockup in /public. Absent brands keep the monogram. */
  logo?: string;
  monogram: string;
  origin: string;
  focus: string;
  summary: string;
  body: string[];
  categories: CategorySlug[];
  featured: boolean;
  tone: BrandTone;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: CategorySlug;
  date: string;
  readingMinutes: number;
  art: ArtVariant;
  featured: boolean;
  sections: Section[];
};

export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: CategorySlug;
  year: number;
  updated: string;
  /** Fecha ISO del corte. Sin valor, el chip dice que el ranking sigue pendiente. */
  surveyedAt?: string;
  readingMinutes: number;
  criteria: string[];
  watchouts: string[];
  sections: Section[];
};
