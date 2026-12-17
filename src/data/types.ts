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

export type Category = {
  slug: CategorySlug;
  name: string;
  subtitle: string;
  summary: string;
  whoFor: string;
  lookFor: string[];
  avoid: string[];
  sections: Section[];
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
  readingMinutes: number;
  criteria: string[];
  watchouts: string[];
  sections: Section[];
};
