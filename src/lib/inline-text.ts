export type InlinePart =
  | { type: "text"; value: string }
  | { type: "internal"; label: string; href: string }
  | { type: "external"; label: string; href: string; rel: string };

/**
 * Rel de un enlace que sale del portal.
 * Mercado Libre (y sus acortadores) es un enlace comercial: sponsored + nofollow.
 * El resto de los externos solo abre en otra pestaña sin ceder la ventana.
 */
export function externalRel(href: string) {
  let host = "";
  try {
    host = new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "noopener noreferrer";
  }
  const sponsored =
    host === "mercadolibre.com.ar" ||
    host.endsWith(".mercadolibre.com.ar") ||
    host === "mercadolibre.com" ||
    host.endsWith(".mercadolibre.com") ||
    host === "meli.la" ||
    host.endsWith(".meli.la");
  return sponsored ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer";
}

function classify(href: string): "internal" | "external" | "invalid" {
  if (href.startsWith("/") && !href.startsWith("//")) {
    if (href.includes("\\") || href.includes("://")) return "invalid";
    return "internal";
  }
  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") return "external";
  } catch {
    return "invalid";
  }
  return "invalid";
}

/** Parte un párrafo con la marca `[texto](href)`. Lo que no es un enlace seguro queda como texto. */
export function parseInline(paragraph: string): InlinePart[] {
  const link = /\[([^\[\]]+)\]\(([^)\s]+)\)/g;
  const parts: InlinePart[] = [];
  let cursor = 0;
  for (const match of paragraph.matchAll(link)) {
    const index = match.index ?? 0;
    const [raw, label, href] = match;
    if (!raw || label === undefined || href === undefined) continue;
    if (index > cursor) parts.push({ type: "text", value: paragraph.slice(cursor, index) });
    const kind = label.trim() ? classify(href) : "invalid";
    if (kind === "internal") parts.push({ type: "internal", label, href });
    else if (kind === "external") parts.push({ type: "external", label, href, rel: externalRel(href) });
    else parts.push({ type: "text", value: raw });
    cursor = index + raw.length;
  }
  if (cursor < paragraph.length) parts.push({ type: "text", value: paragraph.slice(cursor) });
  return parts;
}
