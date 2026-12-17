/**
 * Único lugar del nombre y de la marca.
 * Para renombrar el sitio, cambiá este archivo.
 */

const wordmark = [
  { text: "Guía", accent: false },
  { text: "Suplementos", accent: true },
] as const;

function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export const site = {
  wordmark,
  name: wordmark.map((part) => part.text).join(" "),
  description:
    "Guía independiente de suplementos deportivos en Argentina, para principiantes y para quienes ya entrenan.",
  locale: "es-AR",
  ogLocale: "es_AR",
  copyrightYear: 2026,
  url: siteUrl(),
  medicalDisclaimer:
    "La información de este sitio es editorial y no reemplaza el consejo de un médico, nutricionista u otro profesional de la salud.",
} as const;

type NavItem = {
  href: string;
  label: string;
  /** Completa el nombre accesible cuando la etiqueta visible es corta. */
  hint?: string;
};

export const primaryNav: readonly NavItem[] = [
  { href: "/empezar", label: "Empezar", hint: "la guía para principiantes" },
  { href: "/suplementos", label: "Suplementos" },
  { href: "/noticias", label: "Noticias" },
  { href: "/resenas", label: "Reseñas" },
  { href: "/guias-de-compra", label: "Guías" },
  { href: "/marcas", label: "Marcas" },
];

export const readNav: readonly NavItem[] = [
  { href: "/empezar", label: "Empezar", hint: "la guía para principiantes" },
  { href: "/noticias", label: "Noticias" },
  { href: "/resenas", label: "Reseñas" },
  { href: "/guias-de-compra", label: "Guías de compra" },
];

export const libraryPages = [
  { slug: "empezar", href: "/empezar", label: "Empezar", footer: false },
  {
    slug: "sobre-nosotros",
    href: "/sobre-nosotros",
    label: "Sobre nosotros",
    footer: true,
  },
  {
    slug: "metodologia",
    href: "/metodologia",
    label: "Metodología",
    footer: true,
  },
  {
    slug: "politica-editorial",
    href: "/politica-editorial",
    label: "Política editorial",
    footer: true,
  },
  {
    slug: "aviso-de-afiliados",
    href: "/aviso-de-afiliados",
    label: "Aviso de afiliados",
    footer: true,
  },
  { slug: "contacto", href: "/contacto", label: "Contacto", footer: true },
  {
    slug: "privacidad",
    href: "/privacidad",
    label: "Privacidad",
    footer: true,
  },
] as const;

export type LibrarySlug = (typeof libraryPages)[number]["slug"];

export function libraryPage(slug: string) {
  return libraryPages.find((page) => page.slug === slug);
}
