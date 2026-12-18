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

export type BrandRelatedLink = {
  label: string;
  /** Sin href, la guía todavía no está publicada y se muestra como texto. */
  href?: string;
};

export type Brand = {
  slug: string;
  name: string;
  /** Lockup en /public. El tamaño intrínseco reserva el alto y evita salto de layout. */
  logo: string;
  logoWidth: number;
  logoHeight: number;
  monogram: string;
  /** Eyebrow: "Nacional · Argentina" o "Importada · Estados Unidos". */
  origin: string;
  focus: string;
  summary: string;
  /**
   * Párrafos cortos anteriores. No se renderizan cuando la ficha tiene `sections`.
   */
  body: string[];
  sections: CategorySection[];
  seoTitle: string;
  seoDescription: string;
  h1: string;
  answer: string;
  faqHeading: string;
  faq: CategoryFaq[];
  sources: string[];
  related: BrandRelatedLink[];
  officialUrl: string;
  sameAs: string[];
  /** Importador o distribuidor que la marca lista para Argentina. */
  importer?: RichString;
  categories: CategorySlug[];
  featured: boolean;
  tone: BrandTone;
};

export type ArticleImage = {
  /** Ruta en /public, por ejemplo `/images/articulos/{slug}.jpg`. */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: RichString;
  /** Texto visible: "Foto: {autor} en Unsplash". */
  credit: string;
  creditUrl: string;
  license: string;
  licenseUrl: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  /** Título absoluto para `<title>` y redes. No lleva el sufijo del sitio. */
  seoTitle: string;
  seoDescription: string;
  category: string;
  categorySlug: CategorySlug;
  /** datePublished, sin cambiar al reescribir. */
  date: string;
  /** dateModified editorial (YYYY-MM-DD). */
  updated: string;
  readingMinutes: number;
  art: ArtVariant;
  featured: boolean;
  /** Respuesta directa, arriba del cuerpo. */
  answer: RichString;
  image?: ArticleImage;
  sections: CategorySection[];
  faq: CategoryFaq[];
  sources: string[];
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
  /** Título absoluto para `<title>` y redes. No lleva el sufijo del sitio. */
  seoTitle?: string;
  seoDescription?: string;
  image?: ArticleImage;
  /**
   * Si es false, los listados no muestran la pastilla del año de edición.
   * La guía publicada de creatinas no debe mostrar «2027».
   */
  showEditionYear?: boolean;
  readingMinutes: number;
  criteria: string[];
  watchouts: string[];
  sections: Section[];
};
